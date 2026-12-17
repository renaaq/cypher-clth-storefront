/**
 * Medidas de las prendas para la guía de talles.
 *
 * Viven acá y no en la base a propósito: son contenido de marca que cambia con cada
 * molde, no dato transaccional, y ninguna consulta las necesita. Cuando haya panel de
 * administración se mueven a la base sin que cambie nada de lo que las consume.
 *
 * **Los valores los pasa la marca.** Hasta que lleguen van entre corchetes, que es la
 * convención del diseño aprobado para lo que todavía no está definido. Nunca se estiman:
 * una medida inventada hace que alguien compre un talle que no le va.
 *
 * Una prenda que no está acá no tiene guía, y el link a la guía no se dibuja.
 */

export type MedidaDeTalle = {
  talle: string;
  /** Todas en centímetros, prenda apoyada en plano. */
  pecho: string;
  largo: string;
  manga: string;
};

const PENDIENTE = "[—]";

/**
 * La guía se indexa por slug, así que **renombrar una prenda la rompe en silencio**: la
 * consulta no falla, simplemente deja de encontrar las medidas y el link desaparece. Si
 * algún día cambia otro slug, hay que pasar por acá.
 *
 * Solo S y M: son los talles que la línea ofrece desde la tanda 2. Los dos colores
 * comparten molde, así que comparten medidas, pero van listados por separado porque la
 * guía se busca por slug y mañana pueden no compartirlo.
 */
const DE_LA_CAMPERA_CROPEADA: MedidaDeTalle[] = [
  { talle: "S", pecho: PENDIENTE, largo: PENDIENTE, manga: PENDIENTE },
  { talle: "M", pecho: PENDIENTE, largo: PENDIENTE, manga: PENDIENTE },
];

const MEDIDAS: Record<string, MedidaDeTalle[]> = {
  "campera-cropeada-cypher-rosa": DE_LA_CAMPERA_CROPEADA,
  "campera-cropeada-cypher-roja": DE_LA_CAMPERA_CROPEADA,
};

export function medidasDe(slug: string): MedidaDeTalle[] | undefined {
  const medidas = MEDIDAS[slug];
  return medidas && medidas.length > 0 ? medidas : undefined;
}

/** True mientras la marca no haya pasado ningún número. Lo usa la guía para avisarlo. */
export function medidasPendientes(medidas: MedidaDeTalle[]): boolean {
  return medidas.every(
    (m) => m.pecho === PENDIENTE && m.largo === PENDIENTE && m.manga === PENDIENTE,
  );
}
