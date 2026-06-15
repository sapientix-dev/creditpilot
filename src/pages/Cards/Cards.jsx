import { useState } from "react";

import MainLayout from "../../layouts/MainLayout";
import CardForm from "../../components/cards/CardForm";
import CardList from "../../components/cards/CardList";

export default function Cards() {
  const [refresh, setRefresh] = useState(0);

  function reloadCards() {
    setRefresh((value) => value + 1);
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Mis Tarjetas
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">

          <div>
            <CardForm onCreated={reloadCards} />
          </div>

          <div className="lg:col-span-2">
            <CardList refresh={refresh} />
          </div>

        </div>

      </div>
    </MainLayout>
  );
}