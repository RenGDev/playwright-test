import { describe, it, expect } from 'vitest';
import { applyDiscount } from '../../src/discountHelper';

describe('Discount Helper', () => {
  it('Deve aplicar desconto de 10% corretamente', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  it('Desconto 0% retorna mesmo valor', () => {
    expect(applyDiscount(50, 0)).toBe(50);
  });

  it('Desconto 100% retorna zero', () => {
    expect(applyDiscount(123.45, 100)).toBe(0);
  });

  it('Deve lançar erro para percentual maior que 100', () => {
    expect(() => applyDiscount(100, 150)).toThrow('Percentual inválido');
  });

  it('Deve lançar erro para preço negativo', () => {
    expect(() => applyDiscount(-10, 10)).toThrow('Preço inválido');
  });
});
