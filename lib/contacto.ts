/**
 * Los datos de contacto del checkout: una sola forma de validarlos y de normalizarlos.
 *
 * El mail es el dato más importante de los tres. Hoy es a dónde va el comprobante, y
 * desde la tanda 5 va a ser **el identificador de la cuenta**: la cuenta se crea sola con
 * el mail de la compra, y las compras se suman a la cuenta que tenga ese mail. Un mail que
 * entra con mayúsculas una vez y sin ellas la siguiente son dos cuentas para la misma
 * persona, y un mail sin arroba es un comprobante que no llega a ningún lado.
 *
 * Hasta ahora lo único que lo validaba era el formulario, o sea el navegador, y la server
 * action se puede llamar sin pasar por él.
 */

/**
 * Un mail con forma de mail.
 *
 * A propósito no intenta ser la gramática completa de un mail: esa validación da falsos
 * negativos con direcciones raras pero válidas, y lo que hace falta acá es atajar lo que
 * claramente no va a llegar. Quien lo escriba mal igual no recibe el comprobante; esto es
 * para que no entre basura a una columna que después identifica a una persona.
 */
export const FORMA_DE_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Deja el mail como se va a guardar: sin espacios alrededor y en minúsculas.
 *
 * En minúsculas porque la parte del dominio no distingue mayúsculas y, en la práctica,
 * ningún proveedor usado por acá distingue tampoco la parte de antes. Guardarlo tal cual
 * se escribió haría que `Ana@Gmail.com` y `ana@gmail.com` fueran dos personas distintas
 * para la membresía.
 */
export function normalizarMail(valor: unknown): string {
  return typeof valor === "string" ? valor.trim().toLowerCase() : "";
}

export function esMailValido(valor: string): boolean {
  return FORMA_DE_MAIL.test(valor);
}

/** Un campo de texto del checkout, como se va a guardar. */
export function normalizarTexto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}
