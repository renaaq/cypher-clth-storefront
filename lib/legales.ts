/**
 * Fecha de las páginas legales.
 *
 * Una sola constante para las cuatro: si se actualiza un texto, se cambia acá y las cuatro
 * quedan iguales. Cuatro fechas sueltas se desincronizan a la primera corrección.
 *
 * Es texto y no un `Date` a propósito: lo que importa es la fecha de publicación del texto,
 * no un instante, y formatear una fecha trae de vuelta el problema de la zona horaria.
 */
export const LEGALES_ACTUALIZADO = "10 de octubre de 2026";

/**
 * "Envíos y cambios" de la ficha de prenda.
 *
 * Es un texto **común a todas las prendas** y por eso vive acá y no en una columna de
 * Product: la política de envío y de cambios es de la tienda, no de la campera. Si
 * estuviera copiada en cada prenda, cambiarla querría decir editarlas una por una y
 * acordarse de todas.
 *
 * Lo que sí es de cada prenda —la descripción y la composición— se edita en el panel.
 *
 * Un párrafo por elemento. El detalle completo vive en /envios y /cambios; esto es el
 * resumen que alguien necesita leer antes de comprar.
 */
export const ENVIOS_Y_CAMBIOS_EN_LA_FICHA = [
  "Envíos a todo Uruguay. El despacho puede demorar hasta 48 horas una vez recibido el pago. Cuando el pedido se despacha, te avisamos por mail con su número de rastreo.",
  "Junto con el comprobante de compra te llega un link para hacer una solicitud de cambio o reclamo. Analizamos cada caso y te respondemos.",
];
