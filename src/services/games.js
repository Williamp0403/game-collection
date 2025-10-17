import { supabase } from "./supabase";
import { mapGamesWithPublicUrl } from "../helpers/storage";

export async function fetchGames() {
  const { data, error } = await supabase.from("games").select("*");

  if (error) throw new Error(error.message);

  return mapGamesWithPublicUrl(data);
}

export async function fetchUserGames(userId) {
  const { data, error } = await supabase
    .from("games")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return mapGamesWithPublicUrl(data);
}

export async function fetchDetailsGame(id) {
  const { data, error } = await supabase
    .from("games")
    .select(
      `
      *,
      reviews (
        id,
        text,
        rating,
        created_at,
        user_id (
          id,
          email
        )
      ),
      user_id (
        id,
        email
      )
    `
    )
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);

  // 👇 Generar URL pública a partir del cover_path
  if (data?.cover_path) {
    const { data: publicUrl } = supabase.storage
      .from("games-covers")
      .getPublicUrl(data.cover_path);

    data.cover_url = publicUrl.publicUrl; // añadimos cover_url calculado
  }

  return data;
}

export async function uploadCover(file, userId) {
  const fileExt = file.name.split(".").pop();
  const fileName = `${crypto.randomUUID()}.${fileExt}`;
  const filePath = `games-covers/${userId}/${fileName}`;

  const { error } = await supabase.storage
    .from("games-covers")
    .upload(filePath, file);

  if (error) throw new Error(error.message);

  return filePath; // 👈 devolvemos el path interno
}

export async function createGame({ name, platform, user_id, file }) {
  const coverPath = await uploadCover(file, user_id);

  const { data, error } = await supabase
    .from("games")
    .insert({
      name,
      platform,
      user_id,
      cover_path: coverPath, // 👈 guardamos el path
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function addReview({ gameId, userId, text, rating }) {
  const { data, error } = await supabase
    .from("reviews")
    .insert([
      {
        game_id: gameId,
        user_id: userId,
        text,
        rating,
      },
    ])
    .select("*, user_id(id, email)") // opcional: devolver el review con el usuario
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function editReview({ text, rating, id }) {
  console.log({ text, rating, id });
  const { data, error } = await supabase
    .from("reviews")
    .update({
      text,
      rating,
    })
    .eq("id", id)
    .select("*, user_id(id, email)")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteReview(id) {
  const { data, error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", id)
    .select()
    .single(); // 👈 devuelve la review eliminada

  if (error) throw new Error(error.message);
  return data; // aquí tienes la review eliminada
}

export async function updateGame(gameId, form, file, userId, oldCoverPath) {
  let newCoverPath = oldCoverPath;

  // 1. Si hay un nuevo archivo, reemplazar portada
  if (file) {
    // borrar la anterior
    if (oldCoverPath) {
      const { error: storageError } = await supabase.storage
        .from("games-covers")
        .remove([oldCoverPath]);

      if (storageError) {
        throw new Error(
          "No se pudo borrar la portada anterior: " + storageError.message
        );
      }
    }

    // subir la nueva
    newCoverPath = await uploadCover(file, userId);
  }

  // 2. Actualizar registro en la tabla
  const { data, error } = await supabase
    .from("games")
    .update({
      name: form.name,
      platform: form.platform,
      cover_path: newCoverPath, // 👈 actualizamos el path
    })
    .eq("id", gameId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteGame(id, coverPath) {
  // 1. Borrar la portada del bucket (si existe)
  if (coverPath) {
    const { error: storageError } = await supabase.storage
      .from("games-covers")
      .remove([coverPath]);

    if (storageError) {
      // 👇 Lanzamos error y detenemos el flujo
      throw new Error("No se pudo borrar la portada: " + storageError.message);
    }
  }

  // 2. Si llegamos aquí, la portada se borró bien → borrar el registro
  const { error } = await supabase.from("games").delete().eq("id", id);

  if (error) throw new Error(error.message);

  return true;
}
