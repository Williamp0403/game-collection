import { Link } from "react-router-dom";
import { Logo } from "../components/Logo";
import { useForm } from "react-hook-form";
import { Input } from "../components/Input";
import { MainLayout } from "../layouts/MainLayout";
import { registerUser } from "../services/auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function Register() {
  const { register, handleSubmit } = useForm();

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      toast.success("Revisa tu correo y confirma tu cuenta 📩");
    },
    onError: (error) => {
      console.log("EERORRR", error);
      toast.error(error.message || "Error al crear la cuenta");
    },
  });

  const handleRegister = handleSubmit((form) => {
    if (form.password !== form.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    mutate({
      email: form.email,
      password: form.password,
    });
  });

  return (
    <MainLayout>
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col max-w-md w-full gap-4 border border-slate-700 rounded-lg p-6">
          <div className="flex flex-col items-center gap-3">
            <Logo fontSize="large" />
            <h1 className="font-bold text-2xl">Crear Cuenta</h1>
            <p className="text-sm font-medium text-slate-400">
              Comienza tu colección de videojuegos
            </p>
          </div>
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              {...register("email")}
            />
            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            <Input
              label="Confirmar Contraseña"
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
            />
            <button
              disabled={isPending}
              className="bg-sky-800 p-2.5 rounded font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              Crear Cuenta
            </button>
            <p className="text-center text-sm text-slate-400">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="text-sky-700 font-bold">
                Inicia sesión
              </Link>
            </p>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
