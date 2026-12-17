/**
 * De nombre de color a muestra de color.
 *
 * El color de una variante se guarda como texto ("Rosa", "Roja") porque es lo que escribe
 * quien carga la prenda y es lo que hay que mostrar al lado de la muestra. Para dibujar el
 * cuadradito hace falta además un valor, y ese valor **no se puede adivinar**: "rosa" puede
 * ser cualquier rosa, y el de esta campera es uno en particular.
 *
 * Por eso esto es una lista corta y explícita, con los valores del mockup aprobado, y un
 * color que no está acá **no se dibuja**: se muestra solo su nombre. Inventar un hex
 * parecido sería mentirle a quien compra sobre de qué color es la prenda que le va a
 * llegar. Cuando entre un color nuevo, se agrega acá con el valor que diga la marca.
 *
 * Estos valores no entran al `@theme`: no son colores del sistema, son el color de una
 * prenda. La paleta de la marca sigue siendo de cuatro (ver DESIGN.md).
 */
const MUESTRAS: Record<string, string> = {
  rosa: "#e5a9c3",
  roja: "#c8181d",
  rojo: "#c8181d",
};

/** El hex de un color, o null si no lo tenemos declarado. */
export function muestraDeColor(color: string): string | null {
  return MUESTRAS[color.trim().toLowerCase()] ?? null;
}
