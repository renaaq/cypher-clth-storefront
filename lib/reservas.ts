/**
 * Constantes de las reservas de stock.
 *
 * Están separadas de la lógica para que cambiar los minutos no obligue a entrar a las
 * transacciones que mueven stock.
 */

/**
 * Cuánto se retiene el stock mientras alguien paga.
 *
 * Quince minutos es lo que Mercado Pago recomienda para Checkout Pro y alcanza de sobra
 * para pagar con tarjeta. La preferencia vence al mismo tiempo: si venciera después, se
 * podría pagar una reserva cuyo stock ya volvió a la tienda.
 */
export const MINUTOS_DE_RESERVA = 15;

/**
 * Cada cuánto, como mucho, se barren las reservas vencidas al leer stock.
 *
 * El cron de Vercel en el plan Hobby corre una vez por día, así que esperar al cron
 * dejaría una última unidad abandonada figurando como agotada hasta el día siguiente. Por
 * eso el barrido también corre al leer stock, pero con este freno para no pedirle a la
 * base una pasada por cada visita.
 */
export const SEGUNDOS_ENTRE_BARRIDOS = 60;

/*
 * Topes contra el acaparamiento de stock.
 *
 * Iniciar un pago retiene las prendas 15 minutos. Sin topes, un script podría reservar un
 * drop entero una y otra vez y nadie más podría comprar. Los valores dejan comprar normal
 * (varias prendas, reintentar si algo falla) y cortan el abuso.
 */
/** Unidades del mismo talle y color en una compra. */
export const MAXIMO_POR_TALLE = 3;
/** Unidades en total en una compra. */
export const MAXIMO_UNIDADES = 10;
/** Compras en curso (sin pagar, sin vencer) a la vez desde una misma conexión. */
export const RESERVAS_ACTIVAS_POR_IP = 3;
/** Compras en curso a la vez con un mismo mail. */
export const RESERVAS_ACTIVAS_POR_MAIL = 2;
/** Compras iniciadas por hora desde una misma conexión, pagadas o no. */
export const RESERVAS_POR_HORA_POR_IP = 10;
