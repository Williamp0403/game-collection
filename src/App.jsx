import { useAuth } from "./context/AuthContext";
import { Router } from "./routes/router";

function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900">
        {/* Aquí puedes poner tu buscador o splash */}
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-3xl font-bold text-white">GameVault</h1>
          <p>Buscando sesion...</p>
        </div>
      </div>
    );
  }

  return <Router />;
}

export default App;
