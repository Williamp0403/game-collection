import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchDetailsGame, updateGame } from "../services/games";
import { MainLayout } from "../layouts/MainLayout";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { SchemaGame } from "../schemas/games";
import { Input } from "../components/Input";
import { ImageDropzone } from "../components/ImageDropzone";
import { KeyboardBackspaceOutlined } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";

export function EditGame() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [file, setFile] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["details game", id],
    queryFn: () => fetchDetailsGame(id),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SchemaGame),
  });

  const { mutate, isPending: isUpdating } = useMutation({
    mutationFn: ({ form, file, userId, oldCoverPath }) =>
      updateGame(id, form, file, userId, oldCoverPath),
    onSuccess: () => {
      toast.success("Juego actualizado correctamente");
      queryClient.invalidateQueries(["details game", id]);
      navigate(`/games/${id}`);
    },
    onError: (error) => {
      toast.error(error.message || "Error al actualizar el juego");
    },
  });

  // Pre-cargar datos cuando llegan
  useEffect(() => {
    if (data) {
      reset({
        name: data.name,
        platform: data.platform,
        cover_url: data.cover_url,
      });
    }
  }, [data, reset]);

  const onSubmit = (form) => {
    mutate({
      form,
      file,
      userId: user.id,
      oldCoverPath: data.cover_path,
    });
  };

  return (
    <MainLayout>
      <div className=" space-y-5 p-8">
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
        ) : (
          <div className="flex flex-col items-center gap-20">
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-8 w-2xl">
              <h1 className="text-3xl font-bold mb-2">Editar Juego</h1>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                <Input
                  label="Nombre del Juego"
                  placeholder="Ej: The Legend of Zelda"
                  type="text"
                  error={errors.name}
                  {...register("name")}
                />
                <Input
                  label="Plataforma"
                  placeholder="Ej: Nintendo Switch, PC"
                  type="text"
                  error={errors.platform}
                  {...register("platform")}
                />

                <ImageDropzone
                  file={file}
                  setFile={setFile}
                  label="Portada del Juego*"
                  preview={data?.cover_url}
                />

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="px-4 py-2 rounded bg-slate-700 hover:bg-slate-600 text-white"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 cursor-pointer"
                  >
                    {isUpdating ? "Guardando..." : "Guardar cambios"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
