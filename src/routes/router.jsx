import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "../pages/Home";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { ConfirmEmail } from "../pages/ConfirmEmail";
import { Dashboard } from "../pages/Dashboard";
import { PublicRoute } from "../components/PublicRoute";
import { PrivateRoute } from "../components/PrivateRoute";
import { AddGame } from "../pages/AddGame";
import { DetailsGame } from "../pages/DetailsGame";
import { EditGame } from "../pages/EditGame";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games/:id" element={<DetailsGame />} />
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/confirm" element={<ConfirmEmail />} />
        </Route>

        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/add-game" element={<AddGame />} />
          <Route path="/games/:id/edit" element={<EditGame />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
