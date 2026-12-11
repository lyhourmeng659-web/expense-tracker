/** Returns the sum of transaction amounts in cents. */
export function totalCents(list) {
  return list.reduce((sum, tx) => sum + tx.amountCents, 0);
}

/** Returns transactions matching the specified category. */
export function filterByCategory(list, category) {
  return list.filter((tx) => tx.category === category);
}

/** Returns transactions matching the specified type. */
export function filterByType(list, type) {
  return list.filter((tx) => tx.type === type);
}

/** Calculates income, expenses, balance, and transaction count for a list. */
export function summarize(list) {
  const incomeCents = totalCents(filterByType(list, 'income'));
  const expensesCents = totalCents(filterByType(list, 'expense'));
  return {
    incomeCents: incomeCents,
    expensesCents: expensesCents,
    balanceCents: incomeCents - expensesCents,
    transactionCount: list.length,
  };
}

/** Returns a new list with the transaction matching the ID removed. */
export function removeTransaction(list, id) {
  return list.filter((tx) => tx.id !== id);
}

/** Returns the transaction with the largest expense amount, or null if none exists. */
export function biggestExpense(list) {
  const expenses = filterByType(list, 'expense');

  if (expenses.length === 0) {
    return null;
  }
  const biggest = expenses.reduce((max, tx) => {
    if (tx.amountCents > max.amountCents) {
      return tx;
    }
    return max;
  });
  return biggest;
}

/** Returns expense totals grouped by category. */
export function categoryTotals(list) {
  const expenses = filterByType(list, 'expense');

  return expenses.reduce((total, tx) => {
    total[tx.category] = (total[tx.category] || 0) + tx.amountCents;
    return total;
  }, {});
}
