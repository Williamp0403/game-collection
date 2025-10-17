import { useEffect } from "react";
import { toast } from "sonner";
import { GameCard } from "../components/GameCard";
import { GameCardSkeleton } from "../components/GameCardSkeleton";
import { MainLayout } from "../layouts/MainLayout";
import { fetchGames } from "../services/games";
import { useQuery } from "@tanstack/react-query";

export function Home() {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["games"],
    queryFn: fetchGames,
    retry: 2,
  });

  useEffect(() => {
    if (isError) toast.error(error.message);
  }, [isError, error]);

  return (
    <MainLayout>
      <div className="flex flex-col gap-12 px-10 py-15">
        <div>
          <h1 className="text-5xl font-extrabold text-center mb-4">
            Galería de Videojuegos
          </h1>
          <p className="text-center text-xl text-zinc-400 font-medium">
            Explora la colección completa de la comunidad
          </p>
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {isLoading ? (
            Array.from(new Array(5)).map((_, i) => <GameCardSkeleton key={i} />)
          ) : !isLoading && data.length === 0 ? (
            <p className="font-medium text-slate-300">
              No hay juegos disponibles
            </p>
          ) : (
            data?.map((game) => <GameCard key={game.id} game={game} />)
          )}
        </section>
      </div>
    </MainLayout>
  );
}
