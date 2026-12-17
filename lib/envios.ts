/**
 * Formas de entrega.
 *
 * El envío a domicilio está siempre y su costo lo define la marca acá. El retiro en
 * persona se prende desde el panel y vive en la base, porque es una decisión que la marca
 * cambia de un día para el otro (ver `lib/queries/configuracion.ts`).
 *
 * Este archivo no toca la base: arma la lista a partir de la configuración que le pasan.
 * Así la misma función la usan el servidor, que cobra, y el checkout, que dibuja.
 */

export type TipoDeEntrega = "ENVIO" | "RETIRO";

export type OpcionDeEnvio = {
  id: string;
  tipo: TipoDeEntrega;
  /** Lo que se lee en la opción. */
  nombre: string;
  /** En centésimos. `null` significa "todavía sin definir": no se suma al total. */
  costo: number | null;
  /** Texto chico a la derecha cuando no hay costo. */
  notaDeCosto?: string;
  /** Debajo de la opción. Hoy solo el retiro las tiene: dónde y cómo se retira. */
  indicaciones?: string;
};

export const ENVIO_A_DOMICILIO: OpcionDeEnvio = {
  id: "domicilio",
  tipo: "ENVIO",
  nombre: "Envío a domicilio",
  // $ 280 a todo el país, definido por la marca. En centésimos, como todo el sitio.
  costo: 28000,
};

/**
 * Desde cuánto el envío a domicilio no se cobra. En centésimos, como todo.
 *
 * $ 2.500 es lo que promete la cinta de la home, así que el número vive acá y en ningún
 * otro lado: si la cinta y el cobro salieran de dos constantes distintas, un día dirían
 * cosas distintas y el que quedaría mal es el que promete.
 *
 * Se mide contra el **subtotal de prendas**, sin el envío. Sumarle el envío sería
 * circular: el envío depende del subtotal.
 */
export const ENVIO_GRATIS_DESDE = 250000;

export const RETIRO_ID = "retiro";

/**
 * Las formas de entrega que corresponden, según la configuración.
 *
 * Es pura a propósito: la lee el servidor cuando cobra y el checkout cuando dibuja, y las
 * dos tienen que ver exactamente lo mismo. Quien la llama trae la configuración.
 */
export function opcionesDeEntrega(config: {
  retiroHabilitado: boolean;
  retiroIndicaciones: string | null;
}): OpcionDeEnvio[] {
  const opciones = [ENVIO_A_DOMICILIO];

  if (config.retiroHabilitado && config.retiroIndicaciones) {
    opciones.push({
      id: RETIRO_ID,
      tipo: "RETIRO",
      nombre: "Retiro en persona",
      costo: 0,
      indicaciones: config.retiroIndicaciones,
    });
  }

  return opciones;
}

/**
 * Aclaración bajo las opciones del checkout.
 *
 * Ya no tiene corchetes: la empresa, el plazo y el corte del envío gratis están definidos
 * y escritos en la página de Envíos. Es una sola oración porque va debajo de un selector,
 * no es la política: el detalle vive en /envios y el pie del sitio linkea ahí.
 */
export const NOTA_DE_ENVIO = `Envíos a todo Uruguay por DAC o UES. Despachamos hasta 48 horas después de recibido el pago. Envío gratis en compras desde ${ENVIO_GRATIS_DESDE / 100 >= 1000 ? `$ ${(ENVIO_GRATIS_DESDE / 100).toLocaleString("es-UY")}` : `$ ${ENVIO_GRATIS_DESDE / 100}`}.`;

/** Busca una opción en una lista. La lista sale siempre de `opcionesDeEntrega()`. */
export function opcionPorId(
  opciones: OpcionDeEnvio[],
  id: string | null,
): OpcionDeEnvio | undefined {
  return opciones.find((opcion) => opcion.id === id);
}

/**
 * La opción que viene elegida al entrar al checkout.
 *
 * Con una sola forma de entrega no hay decisión que tomar: obligar a marcarla sería pedir
 * un clic que no elige nada. Con dos no viene nada elegido, porque elegir es del usuario.
 */
export function entregaPorDefecto(opciones: OpcionDeEnvio[]): string {
  return opciones.length === 1 ? (opciones[0]?.id ?? "") : "";
}

/**
 * Cuánto cuesta esta forma de entrega, para este subtotal.
 *
 * **Es la única fuente del costo de envío del sitio.** La usan el servidor para cobrar y
 * el checkout para dibujar, y por eso recibe el subtotal: la regla del envío gratis
 * depende de cuánto se lleva, así que `opcion.costo` por sí solo ya no alcanza para
 * responder la pregunta. Cualquier lugar que lea `opcion.costo` directo se está salteando
 * la regla y va a mostrar un número que no es el que se cobra.
 *
 * El retiro siempre es gratis; el envío a domicilio lo es desde `ENVIO_GRATIS_DESDE`.
 * `null` sigue significando "todavía sin definir", que es lo que corta la compra en
 * `crearReserva`.
 */
export function costoDeEntrega(opcion: OpcionDeEnvio | undefined, subtotal: number): number | null {
  if (!opcion || opcion.costo === null) return null;
  if (opcion.tipo === "RETIRO") return 0;
  return subtotal >= ENVIO_GRATIS_DESDE ? 0 : opcion.costo;
}

/**
 * Cuánto falta para que el envío salga gratis. 0 si ya llegó.
 *
 * Para el aviso del carrito y del checkout. Devuelve centésimos, como todo lo que es
 * plata; quien lo muestre lo pasa por `formatPrice()`.
 */
export function faltaParaEnvioGratis(subtotal: number): number {
  return Math.max(0, ENVIO_GRATIS_DESDE - subtotal);
}

/** Los 19 departamentos, en el orden alfabético con el que se los nombra acá. */
export const DEPARTAMENTOS = [
  "Artigas",
  "Canelones",
  "Cerro Largo",
  "Colonia",
  "Durazno",
  "Flores",
  "Florida",
  "Lavalleja",
  "Maldonado",
  "Montevideo",
  "Paysandú",
  "Río Negro",
  "Rivera",
  "Rocha",
  "Salto",
  "San José",
  "Soriano",
  "Tacuarembó",
  "Treinta y Tres",
] as const;
