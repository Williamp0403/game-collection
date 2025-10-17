import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MainLayout } from "../layouts/MainLayout";
import { addReview, fetchDetailsGame } from "../services/games";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Rating } from "@mui/material";
import { KeyboardBackspaceOutlined } from "@mui/icons-material";
import { ReviewForm } from "../components/ReviewForm";
import { toast } from "sonner";
import { BoxReview } from "../components/BoxReview";
import { useAuth } from "../context/AuthContext";

export function DetailsGame() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isError, isLoading } = useQuery({
    queryKey: ["details game", id],
    queryFn: () => fetchDetailsGame(id),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (newReview) => addReview(newReview),
    onSuccess: () => {
      queryClient.invalidateQueries(["details game", id]);
      toast.success("Review publicada correctamente");
    },
    onError: (error) => {
      toast.error(error.message || "Error al publicar review");
    },
  });

  // Calcular promedio de ratings
  const averageRating =
    data?.reviews && data.reviews.length > 0
      ? data.reviews.reduce((acc, review) => acc + review.rating, 0) /
        data.reviews.length
      : 0;

  const handleReviewSubmit = async (formData) => {
    mutate({
      gameId: id,
      userId: user.id,
      text: formData.text,
      rating: formData.rating,
    });
  };

  return (
    <MainLayout>
      <div className="space-y-5 p-8">
        <button
          onClick={() => navigate(-1)}
          className="flex gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition cursor-pointer"
        >
          <KeyboardBackspaceOutlined />
          Volver
        </button>
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-400"></div>
          </div>
        ) : !isLoading && isError ? (
          <Alert severity="error">Ha ocurrido un error</Alert>
        ) : (
          <div className="flex flex-col items-center gap-20">
            <div className="grid grid-cols-1 w-full max-w-6xl mx-auto overflow-hidden rounded-xl md:grid-cols-2 gap-6 bg-blue-950 shadow-2xl shadow-blue-900">
              {/* Imagen del juego */}
              <img
                className="w-full h-[500px] object-cover rounded-l-xl"
                src={data.cover_url}
                alt={data.name}
              />

              {/* Detalles */}
              <div className="p-6 flex flex-col justify-center">
                <h3 className="text-4xl font-extrabold mb-2">{data.name}</h3>
                <h5 className="text-2xl text-blue-400 font-medium ">
                  {data.platform}
                </h5>
                {data?.reviews && data.reviews.length > 0 && (
                  <div className="flex items-center gap-2 mt-5">
                    <Rating
                      name="average-rating"
                      value={averageRating}
                      precision={0.5}
                      size="large"
                      readOnly
                    />
                    <span className="text-xl">
                      {averageRating.toFixed(1)} / 5
                    </span>
                  </div>
                )}
                <p className="text-slate-400 mt-5">
                  Agregado por{" "}
                  <span className="text-slate-200 font-semibold">
                    {data.user_id?.email}
                  </span>
                </p>
              </div>
            </div>
            {/* Reseñas */}
            <div className="flex flex-col gap-8 max-w-6xl mx-auto w-full">
              <h4 className="text-2xl font-bold">Reseñas</h4>
              <ReviewForm onSubmit={handleReviewSubmit} isPosting={isPending} />
              {data.reviews?.length > 0 ? (
                <div className="space-y-4">
                  {data.reviews.map((review) => (
                    <BoxReview review={review} key={review.id} gameId={id} />
                  ))}
                </div>
              ) : (
                <p>Aun no hay reseñas.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
