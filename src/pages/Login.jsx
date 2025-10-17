import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Logo } from "../components/Logo";
import { Input } from "../components/Input";
import { MainLayout } from "../layouts/MainLayout";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../services/auth";
import { toast } from "sonner";

export function Login() {
  const { register, handleSubmit } = useForm();

  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log(data);
      toast.success("Inicio de sesión exitoso 🎉");
    },
    onError: (error) => {
      toast.error(error.message || "Error al iniciar sesión");
    },
  });

  const handleLogin = handleSubmit((formData) => {
    mutate({
      email: formData.email,
      password: formData.password,
    });
  });

  return (
    <MainLayout>
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col max-w-md w-full gap-4 border border-slate-700 rounded-lg p-6">
          <div className="flex flex-col items-center gap-3">
            <Logo fontSize="large" />
            <h1 className="font-bold text-2xl">Iniciar Sesión</h1>
            <p className="text-sm font-medium text-slate-400">
              Accede a tu colección de videojuegos
            </p>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              {...register("email")}
            />
            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••"
              {...register("password")}
            />
            <button
              disabled={isPending}
              className="bg-sky-800 p-2.5 rounded font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              Iniciar sesión
            </button>
            <p className="text-center text-sm text-slate-400">
              ¿No tienes cuenta?{" "}
              <Link to="/register" className="text-sky-700 font-bold">
                Regístrate
              </Link>
            </p>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
