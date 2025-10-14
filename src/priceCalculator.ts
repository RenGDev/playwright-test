export function calcTotal(values: number[]): number {
  if (values.some(v => v < 0)) throw new Error('Valor inválido');
  return values.reduce((acc, v) => acc + v, 0);
}