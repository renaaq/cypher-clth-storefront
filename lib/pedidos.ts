import { randomInt } from "node:crypto";

/**
 * Constantes de los pedidos, en un solo lugar.
 *
 * Están separadas de las consultas para que cambiar el vencimiento o el formato del
 * número no obligue a entrar a la lógica de stock.
 */

/**
 * Cuánto vive un pedido sin pagar.
 *
 * 48 horas mientras el pago se coordina a mano por Instagram: alguien puede comprar un
 * sábado a la noche y que le contesten el lunes. Cuando entre Mercado Pago (T17) el pago
 * es inmediato y esto baja a los 30 minutos que pide el requerimiento 39.
 */
export const VENCIMIENTO_HORAS = 48;

/**
 * Alfabeto del número de pedido, **sin caracteres que se confunden al dictarlos**: no van
 * `0` ni `O`, ni `1` ni `I`. El número se lee por teléfono o se copia de un mensaje, así
 * que un cero que alguien escribe como "o" es un pedido que no aparece.
 */
const ALFABETO = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/**
 * Diez caracteres, en dos grupos de cinco.
 *
 * El número es la **única** llave de la ficha del pedido: no hay cuentas, así que quien lo
 * conoce ve nombre, mail, teléfono y dirección. Con cinco caracteres el espacio era de
 * 32^5 = 33,5 millones y nada frenaba las consultas: probar números hasta pegarle a un
 * pedido ajeno costaba un request por intento. Con diez son 32^10 ≈ 1,13e15, unos 50 bits,
 * y adivinar deja de ser una opción.
 *
 * Se sigue pudiendo dictar porque va en dos grupos de cinco: CYPH-7F3K2-NPQRS.
 */
const LARGO = 10;

/** Largo de los números emitidos antes del cambio. Siguen siendo válidos para siempre. */
const LARGO_LEGADO = 5;

/**
 * Genera un número tipo `CYPH-7F3K2-NPQRS`. Aleatorio y no correlativo.
 *
 * Va con `randomInt` de `node:crypto` y no con `Math.random()`: esto es un secreto de
 * acceso, y `Math.random()` no es un generador apto para secretos. Solo se llama desde el
 * runtime Node (lo usa `consumirReserva()`), así que importar `node:crypto` es seguro acá.
 */
export function generarNumeroDePedido(): string {
  let cuerpo = "";
  for (let i = 0; i < LARGO; i += 1) {
    cuerpo += ALFABETO[randomInt(ALFABETO.length)];
    // El guion al medio es para poder dictarlo en dos grupos de cinco.
    if (cuerpo.length === 5) cuerpo += "-";
  }
  return `CYPH-${cuerpo}`;
}

/**
 * No es correlativo a propósito: un número que sube de a uno le dice a cualquiera cuántas
 * ventas hubo entre dos compras.
 */
export const COMBINACIONES_POSIBLES = ALFABETO.length ** LARGO;

/**
 * Valida el **formato**, nada más: esto no autoriza a nadie, solo descarta ruido antes de
 * ir a la base.
 *
 * Acepta los dos largos. Si rechazara los de cinco, cada pedido histórico devolvería 404
 * tanto en `/pedido/[numero]` como en el panel, y el link que ya tiene quien compró
 * dejaría de funcionar.
 */
export function esNumeroDePedido(valor: string): boolean {
  const clase = `[${ALFABETO}]`;
  const nuevo = new RegExp(`^CYPH-${clase}{5}-${clase}{5}$`);
  const legado = new RegExp(`^CYPH-${clase}{${LARGO_LEGADO}}$`);
  return nuevo.test(valor) || legado.test(valor);
}
