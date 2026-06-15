import MainLayout from "../../layouts/MainLayout";
import DashboardStats from "../../components/dashboard/DashboardStats";

export default function Dashboard() {
  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <DashboardStats />
    </MainLayout>
  );
}