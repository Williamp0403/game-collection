import { zodResolver } from "@hookform/resolvers/zod";
import { Delete, Edit, Person } from "@mui/icons-material";
import { Avatar, IconButton, Rating, TextField } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SchemaReview } from "../schemas/games";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editReview } from "../services/games";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import { ModalDeleteReview } from "./ModalDeleteReview";

export function BoxReview({ review, gameId }) {
  const [edit, setEdit] = useState(false);
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: editReview,
    onSuccess: (updatedReview) => {
      toast.success("Review actualizada correctamente");
      queryClient.setQueryData(["details game", gameId], (old) => {
        if (!old) return old;
        return {
          ...old,
          reviews: old.reviews.map((r) =>
            r.id === updatedReview.id ? { ...r, ...updatedReview } : r
          ),
        };
      });
      setEdit(false);
    },
    onError: (error) => {
      toast.error(error.message || "Error al actualizar el juego");
    },
  });
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rating: review.rating,
      text: review.text,
    },
    resolver: zodResolver(SchemaReview),
  });

  const rating = watch("rating");
  const currentText = watch("text");

  const hasChanged = currentText !== review.text || rating !== review.rating;

  const submitHandler = (data) => {
    mutate({
      text: data.text,
      rating: data.rating,
      id: review.id,
    });
  };

  const cancel = () => {
    reset({
      rating: review.rating,
      text: review.text,
    });
    setEdit(false);
  };

  if (edit) {
    return (
      <div className="flex flex-col gap-6 bg-slate-900 border border-slate-800 p-5 rounded-lg">
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="flex flex-col gap-6"
        >
          <div>
            <Rating
              precision={0.5}
              value={rating}
              onChange={(_, value) => setValue("rating", value)}
            />
            {errors.rating && (
              <p className="text-red-500 font-medium mt-1">
                {errors.rating.message}
              </p>
            )}
          </div>
          <div className="w-full">
            <TextField
              fullWidth
              {...register("text")}
              id="standard-basic"
              variant="standard"
            />
            {errors.text && (
              <p className="text-red-500 font-medium mt-1">
                {errors.text.message}
              </p>
            )}
          </div>
          <div className="space-x-4">
            <button
              className="bg-blue-800 hover:bg-blue-700 transition-color py-2 px-4 rounded-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={isPending || !hasChanged}
            >
              Guardar
            </button>
            <button
              className="py-2 px-4 rounded-full transition-colors hover:bg-zinc-600 cursor-pointer"
              type="button"
              onClick={cancel}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="flex gap-3 bg-slate-900 border border-slate-800 p-5 rounded-lg">
      <Avatar>
        <Person />
      </Avatar>
      <div className="flex flex-1 flex-col">
        <h4 className="text-lg font-bold">{review.user_id.email}</h4>
        <span className="text-sm text-slate-400">
          {new Date(review.created_at).toLocaleDateString()}
        </span>
        <p className="text-slate-300 my-4">{review.text}</p>
      </div>
      <div className="flex flex-col justify-between items-end">
        <Rating value={review.rating} precision={0.5} readOnly />
        {review.user_id.id === user?.id && (
          <div className="flex items-center gap-2">
            <IconButton onClick={() => setEdit(true)}>
              <Edit />
            </IconButton>
            <ModalDeleteReview id={review.id} gameId={gameId} />
          </div>
        )}
      </div>
    </div>
  );
}
