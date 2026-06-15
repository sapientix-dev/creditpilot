import MainLayout from "../../layouts/MainLayout";

export default function Dashboard() {
  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-8">

        Bienvenido a CreditPilot 🚀

      </h1>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-slate-900 rounded-xl p-6">

          <h3>Deuda Total</h3>

          <p className="text-3xl mt-4 font-bold">

            S/ 0

          </p>

        </div>

        <div className="bg-slate-900 rounded-xl p-6">

          <h3>Disponible</h3>

          <p className="text-3xl mt-4 font-bold">

            S/ 0

          </p>

        </div>

        <div className="bg-slate-900 rounded-xl p-6">

          <h3>Tarjetas</h3>

          <p className="text-3xl mt-4 font-bold">

            0

          </p>

        </div>

        <div className="bg-slate-900 rounded-xl p-6">

          <h3>Utilización</h3>

          <p className="text-3xl mt-4 font-bold">

            0%

          </p>

        </div>

      </div>

    </MainLayout>
  );
}