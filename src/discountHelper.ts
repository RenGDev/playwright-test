/**
 * Aplica um desconto percentual ao preço.
 * @param price preço original (number >= 0)
 * @param percentage percentual de desconto (0..100)
 * @returns preço com desconto (arredondado para 2 casas)
 * @throws Error se percentual inválido ou price < 0
 */
export function applyDiscount(price: number, percentage: number): number {
  if (price < 0) throw new Error('Preço inválido');
  if (!Number.isFinite(price)) throw new Error('Preço inválido');
  if (percentage < 0 || percentage > 100) throw new Error('Percentual inválido');
  const discounted = price * (1 - percentage / 100);
  return parseFloat(discounted.toFixed(2));
}
