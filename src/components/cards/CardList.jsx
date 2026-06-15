import { useEffect, useState } from "react";
import { getCards } from "../../services/cardService";

export default function CardList({ refresh }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadCards() {
    setLoading(true);

    const { data, error } = await getCards();

    if (error) {
      console.error(error);
    } else {
      setCards(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadCards();
  }, [refresh]);

  if (loading) {
    return (
      <div className="text-slate-400">
        Cargando tarjetas...
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="bg-slate-900 rounded-xl p-6 text-center text-slate-400">
        Aún no tienes tarjetas registradas.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-slate-900 rounded-xl p-5 border border-slate-800"
        >
          <div className="flex justify-between items-center">

            <div>
              <h3 className="text-lg font-bold">
                {card.bank}
              </h3>

              <p className="text-slate-400">
                {card.card_name}
              </p>
            </div>

            <div className="text-right">

              <p className="text-blue-400 font-bold">
                **** {card.last_four}
              </p>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-5">

            <div>
              <p className="text-sm text-slate-400">
                Límite
              </p>

              <p>
                S/ {Number(card.credit_limit).toFixed(2)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Disponible
              </p>

              <p>
                S/ {Number(card.available_credit).toFixed(2)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Corte
              </p>

              <p>{card.closing_day}</p>
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Pago
              </p>

              <p>{card.due_day}</p>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}