import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

export function ConfirmEmail() {
  const navigate = useNavigate();

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const access_token = hashParams.get("access_token");
    const refresh_token = hashParams.get("refresh_token");

    if (access_token && refresh_token) {
      // Guardar sesión en Supabase
      supabase.auth
        .setSession({
          access_token,
          refresh_token,
        })
        .then(({ data, error }) => {
          if (error) {
            console.error("Error al confirmar sesión:", error.message);
          } else {
            console.log("Sesión iniciada automáticamente:", data.session);
            // Redirigir al dashboard o donde quieras
            navigate("/dashboard");
          }
        });
    }
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Confirmando tu cuenta...</h1>
      <p>Un momento mientras validamos tu correo.</p>
    </div>
  );
}
