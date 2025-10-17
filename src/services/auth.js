import { supabase } from "./supabase";

export async function loginUser({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function registerUser({ email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "http://localhost:5173/confirm",
    },
  });

  if (error) throw new Error(error.message);

  if (data.user && data.user.identities.length === 0) {
    throw new Error("Este correo ya está registrado. Intenta iniciar sesión.");
  }

  return data;
}
