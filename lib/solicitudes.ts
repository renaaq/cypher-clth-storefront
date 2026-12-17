/**
 * Constantes y etiquetas de las solicitudes de cambio o reclamo.
 *
 * Están separadas de `lib/queries/solicitudes.ts` por el mismo motivo que `lib/reservas.ts`
 * lo está de sus consultas, y acá además es obligatorio: el formulario es un componente
 * cliente, y si importara algo del módulo de consultas se llevaría Prisma —y con él `pg` y
 * `dns`— al bundle del navegador. Esto no importa nada.
 */

/** El largo máximo del mensaje. Suficiente para contar un problema, no para un volcado. */
export const LARGO_MAXIMO_DEL_MENSAJE = 2000;

/** Cuántos envíos tolera una IP antes de que se le cierre la puerta. */
export const SOLICITUDES_POR_IP = 5;

/** Cuánto dura ese bloqueo. */
export const MINUTOS_DE_BLOQUEO_DE_SOLICITUD = 15;

/**
 * Cuántas solicitudes puede acumular un mismo pedido.
 *
 * Tres alcanza para una conversación de ida y vuelta y corta a quien repite el envío. Que
 * el tope exista no se le dice a nadie: pasado el tope la respuesta sigue siendo la misma.
 */
export const SOLICITUDES_POR_PEDIDO = 3;

/**
 * Los cinco motivos, con el texto que lee una persona.
 *
 * El valor es el del enum de la base; la etiqueta corta es la del formulario y la larga la
 * del panel y los mails. Una sola fuente para los tres lugares: si mañana se agrega un
 * motivo, se agrega acá y aparece en todos.
 */
export const MOTIVOS = [
  {
    valor: "ARREPENTIMIENTO",
    enElFormulario: "Me arrepentí de la compra",
    enPalabras: "Arrepentimiento de la compra",
  },
  {
    valor: "FALLA",
    enElFormulario: "La prenda tiene una falla",
    enPalabras: "La prenda tiene una falla",
  },
  {
    valor: "ERROR_EN_EL_PEDIDO",
    enElFormulario: "Me llegó algo distinto a lo que compré",
    enPalabras: "Llegó algo distinto a lo que compró",
  },
  {
    valor: "CAMBIO",
    enElFormulario: "Quiero cambiar el talle o el color",
    enPalabras: "Cambio de talle o color",
  },
  { valor: "OTRO", enElFormulario: "Otro motivo", enPalabras: "Otro motivo" },
] as const;

export const MOTIVO_EN_PALABRAS: Record<string, string> = Object.fromEntries(
  MOTIVOS.map((m) => [m.valor, m.enPalabras]),
);

/** Cómo se lee cada estado de una solicitud. */
export const ESTADO_DE_SOLICITUD_EN_PALABRAS: Record<string, string> = {
  NUEVA: "Nueva",
  EN_REVISION: "En revisión",
  RESUELTA: "Resuelta",
};
