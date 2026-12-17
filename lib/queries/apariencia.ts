import { SHOP_POR_DEFECTO, type AparienciaShop } from "@/lib/apariencia";

/*
 * En la tienda real, el título, el texto y las fotos de la cabecera del shop se editan
 * desde el panel de administración y se guardan en la base. Acá se usan los valores por
 * defecto.
 */

/**
 * Ordena las prendas como se eligió en el panel. Las que no están en la lista (las nuevas,
 * cargadas después de ordenar) van primero.
 */
export function ordenarPrendas<T extends { id: string }>(
  prendas: T[],
  orden: string[] | undefined,
): T[] {
  if (!orden?.length) return prendas;
  const lugar = new Map(orden.map((id, i) => [id, i]));
  const nuevas = prendas.filter((p) => !lugar.has(p.id));
  const ordenadas = prendas
    .filter((p) => lugar.has(p.id))
    .sort((a, b) => lugar.get(a.id)! - lugar.get(b.id)!);
  return [...nuevas, ...ordenadas];
}

/** La apariencia del shop lista para dibujar. */
export async function getAparienciaShop(): Promise<AparienciaShop> {
  return {
    titulo: SHOP_POR_DEFECTO.titulo,
    textoChico: SHOP_POR_DEFECTO.textoChico,
    codigo: SHOP_POR_DEFECTO.codigo,
    fotoCompu: { ...SHOP_POR_DEFECTO.fotoCompu },
    fotoCelu: { ...SHOP_POR_DEFECTO.fotoCelu },
    ordenPrendas: [],
    subidas: { compu: false, celu: false },
  };
}
