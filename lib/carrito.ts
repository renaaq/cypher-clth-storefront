/**
 * El carrito guardado en el navegador.
 *
 * Mientras no haya cuentas (Fase 3), el carrito vive en `localStorage`. Lo único que se
 * guarda es **qué variante y cuántas**: ni el precio ni el stock, que se releen del
 * servidor en cada apertura del panel. Un precio guardado en el navegador es un precio
 * que el visitante puede editar.
 *
 * La etiqueta sí se guarda, pero es solo para poder nombrar la línea cuando el servidor
 * ya no puede resolverla (una variante borrada o una prenda despublicada). Nunca se usa
 * para plata ni para stock.
 */

/** Versionada: si el formato cambia, la clave nueva ignora lo viejo en vez de romperse. */
const CLAVE = "cypher-carrito-v1";

export type LineaGuardada = {
  variantId: string;
  cantidad: number;
  /** Solo para mostrar si el servidor ya no conoce la variante. No es fuente de verdad. */
  etiqueta: { nombre: string; talle: string };
};

type CarritoGuardado = {
  v: 1;
  lineas: LineaGuardada[];
};

function esLineaValida(x: unknown): x is LineaGuardada {
  if (typeof x !== "object" || x === null) return false;
  const l = x as Record<string, unknown>;
  const e = l.etiqueta as Record<string, unknown> | undefined;
  return (
    typeof l.variantId === "string" &&
    l.variantId.length > 0 &&
    typeof l.cantidad === "number" &&
    Number.isInteger(l.cantidad) &&
    l.cantidad > 0 &&
    typeof e === "object" &&
    e !== null &&
    typeof e.nombre === "string" &&
    typeof e.talle === "string"
  );
}

/**
 * Lee el carrito del navegador.
 *
 * Todo lo que puede fallar se traga a propósito: en una ventana privada el acceso tira
 * excepción, y un valor corrupto (editado a mano, o de una versión vieja que se coló) no
 * tiene por qué romper la página. En cualquiera de esos casos el carrito arranca vacío,
 * que es un estado válido y no una pantalla en blanco.
 */
export function leerCarrito(): LineaGuardada[] {
  if (typeof window === "undefined") return [];

  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (!crudo) return [];

    const dato: unknown = JSON.parse(crudo);
    if (typeof dato !== "object" || dato === null) return [];

    const { v, lineas } = dato as Partial<CarritoGuardado>;
    if (v !== 1 || !Array.isArray(lineas)) return [];

    // Se filtran las líneas malas en vez de descartar el carrito entero: si una sola vino
    // rota, no hay razón para perder las demás.
    return lineas.filter(esLineaValida);
  } catch {
    return [];
  }
}

/** Guarda el carrito. Si el navegador no deja escribir, se sigue igual: se pierde al recargar. */
export function guardarCarrito(lineas: LineaGuardada[]): void {
  if (typeof window === "undefined") return;

  try {
    const dato: CarritoGuardado = { v: 1, lineas };
    window.localStorage.setItem(CLAVE, JSON.stringify(dato));
  } catch {
    // Cuota llena o almacenamiento bloqueado. No hay nada que hacer y no vale romper.
  } finally {
    // Aunque no se haya podido persistir, la sesión en curso tiene que ver su carrito.
    foto = lineas;
    for (const oyente of oyentes) oyente();
  }
}

export function contarPrendas(lineas: { cantidad: number }[]): number {
  return lineas.reduce((total, linea) => total + linea.cantidad, 0);
}

/* -------------------------------------------------------------------------- */
/*  Store externo                                                              */
/* -------------------------------------------------------------------------- */

/**
 * `localStorage` es un store externo a React, así que se lee con `useSyncExternalStore` y
 * no leyéndolo en un efecto: el hook ya sabe que en el servidor no hay valor, y por eso
 * pide un `getServerSnapshot` aparte.
 *
 * La foto tiene que estar cacheada. `getSnapshot` se llama en cada render y si devolviera
 * un array nuevo cada vez, React lo vería siempre distinto y entraría en un bucle. Se
 * re-parsea solo cuando algo escribe.
 */
let foto: LineaGuardada[] | null = null;
const VACIO: LineaGuardada[] = [];
const oyentes = new Set<() => void>();

function avisar() {
  foto = null;
  for (const oyente of oyentes) oyente();
}

export function suscribirseAlCarrito(oyente: () => void): () => void {
  oyentes.add(oyente);
  // Otra pestaña del mismo sitio también puede tocar el carrito.
  const alStorage = (evento: StorageEvent) => {
    if (evento.key === CLAVE) avisar();
  };
  window.addEventListener("storage", alStorage);

  return () => {
    oyentes.delete(oyente);
    window.removeEventListener("storage", alStorage);
  };
}

export function fotoDelCarrito(): LineaGuardada[] {
  foto ??= leerCarrito();
  return foto;
}

/** En el servidor el carrito siempre está vacío: es lo que se renderiza en el HTML. */
export function fotoEnElServidor(): LineaGuardada[] {
  return VACIO;
}
