import { TANDAS_POR_DEFECTO, type Tanda } from "@/lib/colecciones";

/** Las tandas de /colecciones. En producción se editan desde el panel; acá, las de siempre. */
export async function getTandas(): Promise<Tanda[]> {
  return TANDAS_POR_DEFECTO;
}
