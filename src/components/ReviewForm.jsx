import { useForm } from "react-hook-form";
import { Rating } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { SchemaReview } from "../schemas/games";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function ReviewForm({ onSubmit, isPosting }) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rating: 0,
      text: "",
    },
    resolver: zodResolver(SchemaReview),
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  const rating = watch("rating");

  const submitHandler = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="bg-slate-900 border border-slate-800 p-6 rounded-lg space-y-5"
      >
        <h6 className="text-lg font-bold">Escribe una reseña</h6>
        <div className="flex flex-col">
          <span>Calificación</span>
          <Rating
            name="rating"
            precision={0.5}
            size="large"
            value={rating}
            onChange={(_, value) => setValue("rating", value)}
          />
          {errors.rating && (
            <p className="text-red-500 font-medium">{errors.rating.message}</p>
          )}
        </div>
        <div className="flex flex-col">
          <span>Tu reseña</span>
          <textarea
            {...register("text")}
            className="min-h-24 p-3 outline-none resize-none bg-slate-800 rounded-md"
            placeholder="Comparte tu opinión sobre este juego..."
          />
          {errors.text && (
            <p className="text-red-500 font-medium">{errors.text.message}</p>
          )}
        </div>

        <button
          disabled={!user || isPosting}
          type="submit"
          className="bg-blue-800 px-4 py-2 rounded-full hover:bg-blue-700 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPosting ? "Publicando..." : "Publicar Reseña"}
        </button>
      </form>
      {!user && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-xs flex flex-col items-center justify-center rounded-lg">
          <p className="text-white text-center font-semibold mb-4">
            Necesitas iniciar sesión para comentar una reseña
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md cursor-pointer"
          >
            Iniciar sesión
          </button>
        </div>
      )}
    </div>
  );
}
