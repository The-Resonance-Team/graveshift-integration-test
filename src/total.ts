/** Add the amounts in a synthetic order. */
export function calculateTotal(amounts: readonly number[]): number {
  return amounts.reduce((total, amount) => total + amount, 0);
}
