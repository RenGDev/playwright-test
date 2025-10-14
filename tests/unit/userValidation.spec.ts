import { describe, it, expect } from 'vitest';
import { validateUser } from '../../src/userValidation';

describe('User Validation', () => {
  it('Deve validar usuário/senha corretos', () => {
    expect(validateUser('lorenzo_01', 'senha123')).toBe(true);
  });

  it('Deve retornar falso se a senha for curta (<6)', () => {
    expect(validateUser('lorenzo', '123')).toBe(false);
  });

  it('Deve retornar falso se o usuário tiver caracteres inválidos', () => {
    expect(validateUser('lorenzo@', 'senha123')).toBe(false);
  });

  it('Deve retornar falso se username ou password estiverem vazios', () => {
    expect(validateUser('', 'senha123')).toBe(false);
    expect(validateUser('lorenzo', '')).toBe(false);
  });

  it('Deve retornar falso se tipo não for string', () => {
    // @ts-expect-error: testar comportamento runtime com tipos errados
    expect(validateUser(null, undefined)).toBe(false);
  });
});
