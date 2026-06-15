import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await login(email, password);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

      <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-800">

        <h1 className="text-4xl font-bold text-center text-blue-500">
          CreditPilot
        </h1>

        <p className="text-center text-slate-400 mt-2 mb-8">
          Administra todas tus tarjetas en un solo lugar
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>

            <label className="text-sm text-slate-300">
              Correo
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          <div>

            <label className="text-sm text-slate-300">
              Contraseña
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500 p-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 transition py-3 font-semibold disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6">

          ¿No tienes cuenta?

          <Link
            to="/register"
            className="text-blue-500 ml-2 hover:underline"
          >
            Crear cuenta
          </Link>

        </p>

      </div>

    </div>
  );
}