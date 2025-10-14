import { describe, it, expect } from 'vitest';
import { addToCart, removeFromCart, cartTotal } from '../../src/cartHelper';

describe('Cart Helper', () => {
  it('Deve adicionar produto ao carrinho', () => {
    const result = addToCart([], 'camisa');
    expect(result).toContain('camisa');
  });

  it('Deve lançar erro se tentar adicionar produto repetido', () => {
    expect(() => addToCart(['camisa'], 'camisa')).toThrowError('Produto já adicionado');
  });

  it('Deve remover produto do carrinho', () => {
    const result = removeFromCart(['camisa', 'mochila'], 'mochila');
    expect(result).not.toContain('mochila');
  });

  it('Deve calcular total de preços corretamente', () => {
    expect(cartTotal([10, 20, 30])).toBe(60);
  });
});
