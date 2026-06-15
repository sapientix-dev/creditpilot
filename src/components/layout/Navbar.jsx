import { logout } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex justify-between items-center px-8">

      <div>
        <h2 className="text-xl font-bold">
          Hola 👋
        </h2>

        <p className="text-slate-400">
          Bienvenido a CreditPilot
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
      >
        Cerrar sesión
      </button>
    </header>
  );
}