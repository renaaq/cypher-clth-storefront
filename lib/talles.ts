/**
 * El orden en que se muestran los talles.
 *
 * Hace falta porque **ningún orden de la base sirve**: alfabético da "L, M, S" y por SKU
 * da lo mismo, porque el talle va adentro del SKU. Un talle es una escala, no una palabra,
 * y la escala se declara una vez acá.
 *
 * Lo usan la ficha de la prenda y el bloque de información de Last Drop; si queda en uno
 * solo de los dos, la home y la ficha muestran los mismos talles en distinto orden.
 */
const ORDEN_DE_TALLES = ["XS", "S", "M", "L", "XL", "XXL"];

/** Ordena talles por la escala de la marca. Lo que no esté en la escala va al final, alfabético. */
export function ordenarTalles(talles: string[]): string[] {
  return [...talles].sort((a, b) => {
    const ia = ORDEN_DE_TALLES.indexOf(a);
    const ib = ORDEN_DE_TALLES.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}
