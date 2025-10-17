import { Skeleton } from "@mui/material";

export function GameCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-700 shadow-md  cursor-pointer">
      {/* Imagen rectangular */}
      <div className="aspect-[4/5] overflow-hidden">
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          animation="wave"
          sx={{ bgcolor: "grey.800" }}
        />
      </div>

      {/* Texto simulado */}
      <div className="px-4 py-6 space-y-2">
        <Skeleton
          variant="text"
          width="70%"
          height={28}
          animation="wave"
          sx={{ bgcolor: "grey.800" }}
        />
        <Skeleton
          variant="text"
          width="40%"
          height={20}
          animation="wave"
          sx={{ bgcolor: "grey.800" }}
        />
      </div>
    </div>
  );
}
