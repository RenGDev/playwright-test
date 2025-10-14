/**
 * Valida um par username/password básico.
 * Regras:
 *  - username e password devem existir (não vazios)
 *  - password com pelo menos 6 caracteres
 *  - username só permite letras, números e underscore
 *
 * @returns true se válido, false caso contrário
 */
export function validateUser(username: string, password: string): boolean {
  if (!username || !password) return false;
  if (typeof username !== 'string' || typeof password !== 'string') return false;
  if (password.length < 6) return false;
  // permite letras, números e underscore, pelo menos 1 caractere
  if (!/^[a-zA-Z0-9_]+$/.test(username)) return false;
  return true;
}
