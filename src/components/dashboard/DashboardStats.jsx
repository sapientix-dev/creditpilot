import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboardService";
import StatCard from "../ui/StatCard";

export default function DashboardStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const { data } = await getDashboardStats();
    setStats(data);
  }

  if (!stats) {
    return <p>Cargando estadísticas...</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
      <StatCard
        title="Tarjetas"
        value={stats.totalCards}
        icon="💳"
      />

      <StatCard
        title="Deuda Total"
        value={`S/ ${stats.totalDebt.toFixed(2)}`}
        icon="💰"
      />

      <StatCard
        title="Disponible"
        value={`S/ ${stats.availableCredit.toFixed(2)}`}
        icon="🟢"
      />

      <StatCard
        title="Utilización"
        value={`${stats.utilization}%`}
        icon="📈"
      />
    </div>
  );
}