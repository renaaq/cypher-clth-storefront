/**
 * Descuento por prenda.
 *
 * Es un porcentaje entero de 0 a 50 que se carga en el panel. Se aplica sobre el precio
 * (el de la variante si tiene uno propio, si no el de la prenda) y el resultado se redondea
 * al peso, para que nunca se cobren centésimos sueltos. Lo calcula siempre el servidor: el
 * navegador nunca manda ni el porcentaje ni el monto.
 */
export const DESCUENTO_MAXIMO = 50;

export function descuentoValido(descuento: number | null | undefined): number {
  const d = Math.round(Number(descuento) || 0);
  return Math.min(Math.max(d, 0), DESCUENTO_MAXIMO);
}

/** Precio final en centésimos, con el descuento aplicado y redondeado al peso. */
export function conDescuento(centesimos: number, descuento: number | null | undefined): number {
  const d = descuentoValido(descuento);
  if (d === 0) return centesimos;
  return Math.round((centesimos * (100 - d)) / 100 / 100) * 100;
}
