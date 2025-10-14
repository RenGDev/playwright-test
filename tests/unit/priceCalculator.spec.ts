import { describe, it, expect } from 'vitest';
import { calcTotal } from '../../src/priceCalculator';

describe('Price Calculator', () => {
  it('Deve calcular preço total corretamente', () => {
    expect(calcTotal([10, 20, 30])).toBe(60);
  });
  it('Deve retornar 0 se a lista for vazia', () => {
    expect(calcTotal([])).toBe(0);
  });
  it('Deve lançar erro para valores negativos', () => {
    expect(() => calcTotal([10, -5])).toThrowError();
  });
});
