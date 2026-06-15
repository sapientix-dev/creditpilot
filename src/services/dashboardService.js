import { getCards } from "./cardService";

export async function getDashboardStats() {
  const { data: cards, error } = await getCards();

  if (error) {
    return { error };
  }

  const totalCards = cards.length;

  const totalLimit = cards.reduce(
    (sum, card) => sum + Number(card.credit_limit || 0),
    0
  );

  const availableCredit = cards.reduce(
    (sum, card) => sum + Number(card.available_credit || 0),
    0
  );

  const totalDebt = totalLimit - availableCredit;

  const utilization =
    totalLimit > 0
      ? ((totalDebt / totalLimit) * 100).toFixed(1)
      : 0;

  return {
    data: {
      totalCards,
      totalLimit,
      availableCredit,
      totalDebt,
      utilization,
      cards,
    },
  };
}