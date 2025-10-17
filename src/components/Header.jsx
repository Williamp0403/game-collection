import { Link, NavLink } from "react-router-dom";
import { Home, LayersOutlined, Login } from "@mui/icons-material";
import { Logo } from "./Logo";
import { useAuth } from "../context/AuthContext";
import { MenuUser } from "./Menu";

export function Header() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 left-0 right-0 z-50 flex justify-between items-center border-b border-slate-800 bg-slate-900/50 backdrop-blur px-10 py-4">
      <Link to="/" className="flex items-center gap-2">
        <Logo />
        <h1 className="font-extrabold text-xl">GameVault</h1>
      </Link>
      <nav className="flex items-center gap-10">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${
              isActive ? "text-blue-800 font-semibold" : "text-slate-300"
            } flex items-center gap-2`
          }
        >
          <Home />
          Galería
        </NavLink>
        {user && (
          <>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `${
                  isActive ? "text-blue-800 font-semibold" : "text-slate-300"
                } flex items-center gap-2`
              }
            >
              <LayersOutlined />
              Dashboard
            </NavLink>
            <MenuUser />
          </>
        )}
      </nav>
      {!user && (
        <div className="flex items-center gap-5">
          <NavLink to="/login">
            <button className="flex gap-3  p-2 items-center cursor-pointer rounded-md hover:bg-slate-700 transition-colors duration-200">
              <Login fontSize="small" />
              Iniciar sesión
            </button>
          </NavLink>
          <NavLink to="/register">
            <button className="bg-sky-700 text-white font-medium rounded-md px-4 py-2 hover:bg-sky-600 duration-300 cursor-pointer">
              Registrarse
            </button>
          </NavLink>
        </div>
      )}
    </header>
  );
}
