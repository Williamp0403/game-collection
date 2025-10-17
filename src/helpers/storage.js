import { supabase } from "../services/supabase";

export function mapGameWithPublicUrl(game) {
  if (!game.cover_path) return game;

  const { data: publicUrl } = supabase.storage
    .from("games-covers")
    .getPublicUrl(game.cover_path);

  return {
    ...game,
    cover_url: publicUrl.publicUrl,
  };
}

export function mapGamesWithPublicUrl(games) {
  return games.map(mapGameWithPublicUrl);
}
