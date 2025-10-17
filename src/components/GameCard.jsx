import { Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { ModalDeleteGame } from "./ModalDeleteGame";
import { IconButton } from "@mui/material";

export function GameCard({ game, variant = "public" }) {
  const navigate = useNavigate();

  return (
    <div
      key={game.id}
      className="group relative overflow-hidden rounded-xl border border-slate-700 shadow-md hover:shadow-2xl transition-shadow duration-300 hover:shadow-sky-400"
    >
      <div
        onClick={() => navigate(`/games/${game.id}`)}
        className="aspect-[4/5] overflow-hidden cursor-pointer"
      >
        <img
          src={game.cover_url}
          className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="relative px-4 py-5 space-y-1">
        <h3 className="text-lg text-white font-bold truncate">{game.name}</h3>
        <h4 className="text-slate-400 font-medium text-sm">{game.platform}</h4>
      </div>
      {variant === "dashboard" && (
        <div className="flex justify-center gap-3 p-3 border-t border-slate-700 bg-slate-900/60">
          <IconButton onClick={() => navigate(`/games/${game.id}/edit`)}>
            <Edit />
          </IconButton>
          <ModalDeleteGame game={game} />
        </div>
      )}
    </div>
  );
}
