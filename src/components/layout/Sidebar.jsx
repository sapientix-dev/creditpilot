import { Home, CreditCard, ArrowRightLeft, Wallet, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 h-screen border-r border-slate-800 flex flex-col">

      <div className="p-6">

        <h1 className="text-2xl font-bold text-blue-500">

          CreditPilot

        </h1>

      </div>

      <nav className="flex-1">

        <ul className="space-y-2 px-3">

          <li className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">

            <Home size={20}/>

            Dashboard

          </li>

          <li className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">

            <CreditCard size={20}/>

            Tarjetas

          </li>

          <li className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">

            <Wallet size={20}/>

            Movimientos

          </li>

          <li className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">

            <ArrowRightLeft size={20}/>

            Ruleteo

          </li>

          <li className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">

            <Settings size={20}/>

            Configuración

          </li>

        </ul>

      </nav>

    </aside>
  );
}