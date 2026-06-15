import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: "🏠" },
  { name: "Tarjetas", path: "/cards", icon: "💳" },
  { name: "Movimientos", path: "/transactions", icon: "💸" },
  { name: "Ruleteo", path: "/roulette", icon: "🔄" },
  { name: "Calendario", path: "/calendar", icon: "📅" },
  { name: "Reportes", path: "/reports", icon: "📈" },
  { name: "Configuración", path: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-5">

      <h1 className="text-2xl font-bold text-blue-500 mb-10">
        CreditPilot
      </h1>

      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}