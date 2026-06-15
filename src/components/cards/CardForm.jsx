import { useState } from "react";
import { createCard } from "../../services/cardService";

const BANKS = [
  "BCP",
  "Interbank",
  "BBVA",
  "Scotiabank",
  "Falabella",
  "Ripley",
  "OH!",
  "Pichincha"
];

export default function CardForm({ onCreated }) {
  const [form, setForm] = useState({
    bank: "",
    card_name: "",
    last_four: "",
    credit_limit: "",
    available_credit: "",
    interest_rate: "",
    closing_day: "",
    due_day: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    const { error } = await createCard({
      ...form,
      credit_limit: Number(form.credit_limit),
      available_credit: Number(form.available_credit),
      interest_rate: Number(form.interest_rate),
      closing_day: Number(form.closing_day),
      due_day: Number(form.due_day),
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setForm({
      bank: "",
      card_name: "",
      last_four: "",
      credit_limit: "",
      available_credit: "",
      interest_rate: "",
      closing_day: "",
      due_day: "",
    });

    onCreated();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 rounded-xl p-6 space-y-4"
    >
      <h2 className="text-xl font-bold">Nueva Tarjeta</h2>

      <select
        name="bank"
        value={form.bank}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
        required
      >
        <option value="">Selecciona un banco</option>

        {BANKS.map((bank) => (
          <option key={bank} value={bank}>
            {bank}
          </option>
        ))}
      </select>

      <input
        name="card_name"
        placeholder="Nombre de la tarjeta"
        value={form.card_name}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
        required
      />

      <input
        name="last_four"
        placeholder="Últimos 4 dígitos"
        maxLength={4}
        value={form.last_four}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
        required
      />

      <input
        type="number"
        name="credit_limit"
        placeholder="Límite de crédito"
        value={form.credit_limit}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
        required
      />

      <input
        type="number"
        name="available_credit"
        placeholder="Crédito disponible"
        value={form.available_credit}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
        required
      />

      <input
        type="number"
        name="interest_rate"
        placeholder="Tasa de interés (%)"
        value={form.interest_rate}
        onChange={handleChange}
        className="w-full bg-slate-800 p-3 rounded"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          name="closing_day"
          placeholder="Día de corte"
          value={form.closing_day}
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded"
        />

        <input
          type="number"
          name="due_day"
          placeholder="Día de pago"
          value={form.due_day}
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded"
        />
      </div>

      <button
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 rounded p-3"
      >
        {loading ? "Guardando..." : "Guardar tarjeta"}
      </button>
    </form>
  );
}