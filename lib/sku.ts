import { createHash } from "node:crypto";

/**
 * El código interno de una variante.
 *
 * Tenía dos formas de chocar, y el `sku` es `@unique` en toda la tabla, así que un choque
 * no es un código feo: es una variante que no se puede crear.
 *
 * 1. **El slug se cortaba a diez caracteres.** `campera-cypher-roja` y
 *    `campera-cypher-rosa` dan los dos `CAMPERACYP`, así que al cargar el talle S del
 *    segundo color la creación fallaba. Con los nombres de la tanda 2 —dos colores de la
 *    misma línea— eso dejaba de ser hipotético.
 * 2. **No incluía el color.** `@@unique([productId, size, color])` permite el mismo talle
 *    en dos colores dentro de la misma prenda, y esas dos variantes compartían `sku`.
 *
 * La solución no es alargar el prefijo legible hasta que deje de chocar: el prefijo está
 * para leerlo de un vistazo. Se le agrega una huella de cuatro hex de `slug|talle|color`
 * completos, que es lo que distingue dos códigos que empiezan igual. Es determinística, así
 * que correr el seed dos veces da el mismo código, y el `@unique` de la base sigue siendo
 * la red de abajo.
 */
export function skuDeVariante(slug: string, size: string, color: string): string {
  const legible = slug
    .replace(/[^a-z0-9]/gi, "")
    .slice(0, 12)
    .toUpperCase();
  const talle = size.trim().toUpperCase();
  const huella = createHash("sha256")
    .update(`${slug}|${talle}|${color.trim().toLowerCase()}`)
    .digest("hex")
    .slice(0, 4)
    .toUpperCase();

  return `CYPH-${legible}-${talle}-${huella}`;
}
