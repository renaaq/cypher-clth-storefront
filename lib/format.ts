// Los precios se guardan en centésimos y se muestran en pesos enteros:
// el retail uruguayo no muestra centésimos. Sin style: "currency", porque el símbolo
// del peso uruguayo se dibuja distinto en cada navegador ($U, UYU, $) y el precio
// cambiaría de forma según quién entre: el "$" lo ponemos nosotros.
const pesos = new Intl.NumberFormat("es-UY", { maximumFractionDigits: 0 });

/**
 * Formatea un precio guardado en centésimos. 249000 => "$ 2.490".
 * Es la única función que decide cómo se ve un precio en el sitio.
 */
export function formatPrice(centesimos: number): string {
  return `$ ${pesos.format(centesimos / 100)}`;
}

/**
 * Uruguay, siempre.
 *
 * En Vercel el servidor corre en UTC, así que sin esto una compra de las 21:30 de un lunes
 * figura hecha a las 00:30 del martes. Una fecha mal puesta en un comprobante es una
 * discusión con quien compró, así que la zona se declara y no se deja al ambiente.
 */
export const ZONA = "America/Montevideo";

const soloFecha = new Intl.DateTimeFormat("es-UY", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: ZONA,
});

const soloHora = new Intl.DateTimeFormat("es-UY", {
  hour: "2-digit",
  minute: "2-digit",
  // Reloj de 24 horas: es-UY por defecto devuelve "11:25 p. m.", y en un comprobante
  // uruguayo la hora se lee 23:25. El default del locale no es el uso del país.
  hour12: false,
  timeZone: ZONA,
});

/** 29/09/2026 a las 18:42. Es la fecha que se lee en el comprobante del mail. */
export function formatFechaHora(fecha: Date): string {
  return `${soloFecha.format(fecha)} a las ${soloHora.format(fecha)}`;
}
