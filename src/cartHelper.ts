export function addToCart(cart: string[], product: string): string[] {
  if (cart.includes(product)) throw new Error('Produto já adicionado');
  return [...cart, product];
}

export function removeFromCart(cart: string[], product: string): string[] {
  if (!cart.includes(product)) throw new Error('Produto não encontrado');
  return cart.filter(p => p !== product);
}

export function cartTotal(prices: number[]): number {
  if (prices.some(p => p < 0)) throw new Error('Preço inválido');
  return prices.reduce((acc, p) => acc + p, 0);
}
