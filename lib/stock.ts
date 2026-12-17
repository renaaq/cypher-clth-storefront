/**
 * Stock de una prenda, sumado sobre sus variantes activas.
 *
 * Una prenda está **agotada** cuando no queda ninguna unidad en ningún talle ni color. Eso
 * incluye a la prenda que todavía no tiene variantes cargadas: no hay nada que vender.
 */
export function stockTotal(variants: { stock: number }[]): number {
  return variants.reduce((total, v) => total + Math.max(0, v.stock), 0);
}

export function estaAgotada(variants: { stock: number }[]): boolean {
  return stockTotal(variants) === 0;
}
