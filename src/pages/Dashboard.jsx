import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import { MainLayout } from "../layouts/MainLayout";
import { fetchUserGames } from "../services/games";
import { GameCardSkeleton } from "../components/GameCardSkeleton";
import { GameCard } from "../components/GameCard";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { SportsEsportsOutlined } from "@mui/icons-material";

export function Dashboard() {
  const { user } = useAuth();

  const {
    data: games,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["games", user?.id], // clave única por usuario
    queryFn: () => fetchUserGames(user.id),
    enabled: !!user, // solo corre si hay usuario
  });

  if (isError) {
    toast.error(error.message);
  }

  return (
    <MainLayout>
      <div className="flex flex-col gap-6 p-10">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-3">Mi Colección</h1>
            <p className="text-lg font-medium text-slate-400">
              {games?.length} juego(s) en tu colección
            </p>
          </div>
          <Link
            to="/dashboard/add-game"
            className="flex gap-2 bg-blue-800 py-2 px-4 rounded font-semibold cursor-pointer"
          >
            <SportsEsportsOutlined />
            Agregar Juego
          </Link>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <GameCardSkeleton key={i} />
            ))}
          </div>
        ) : !isLoading && games?.length === 0 ? (
          <p className="text-slate-400">Aún no has agregado juegos.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {games?.map((game) => (
              <GameCard key={game.id} game={game} variant="dashboard" />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
