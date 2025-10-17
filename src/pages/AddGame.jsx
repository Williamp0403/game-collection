import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { Input } from "../components/Input";
import { MainLayout } from "../layouts/MainLayout";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { createGame } from "../services/games";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import {
  KeyboardBackspaceOutlined,
  SportsEsportsOutlined,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { SchemaGame } from "../schemas/games";
import { ImageDropzone } from "../components/ImageDropzone";

export function AddGame() {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SchemaGame),
  });
  const [file, setFile] = useState(null);
  const { mutate, isPending } = useMutation({
    mutationFn: createGame,
    onSuccess: (data) => {
      toast.success(`Juego "${data.name}" agregado 🎮`);
      reset();
      setFile(null);
    },
    onError: (error) => {
      toast.error(error.message || "Error al agregar el juego");
    },
  });

  const handleGame = handleSubmit((form) => {
    mutate({
      name: form.name,
      platform: form.platform,
      user_id: user.id,
      file,
    });
  });

  return (
    <MainLayout>
      <div className="flex flex-col items-center gap-5 p-8">
        <Link
          className="flex self-start gap-2 bg-blue-900 rounded-lg p-2"
          to="/dashboard"
        >
          <KeyboardBackspaceOutlined />
          Volver a mi colección de juegos
        </Link>
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-8 w-2xl">
          <h1 className="text-3xl font-bold mb-2">Agregar Juego</h1>
          <p className="text-slate-400 font-medium">
            Añade un nuevo videojuego a tu colección
          </p>
          <form onSubmit={handleGame} className="flex flex-col gap-6">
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
            />
            <button
              disabled={isPending}
              className="flex gap-2 items-center justify-center bg-sky-800 text-white p-3 cursor-pointer rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SportsEsportsOutlined />
              {isPending ? "Guardando..." : "Agregar Juego"}
            </button>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
