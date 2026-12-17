import { LINEAS, PRENDAS, type Prenda } from "@/lib/demo/catalogo";

/*
 * Consultas del catálogo.
 *
 * En producción cada función es una consulta Prisma contra Postgres. En este repositorio
 * leen el catálogo de demostración (`lib/demo/catalogo.ts`) y devuelven exactamente las
 * mismas formas, así que páginas y componentes no cambian.
 */

/** Lo que necesita una tarjeta de producto: las fotos (FRONT/BACK para el hover) y las variantes. */
export type ProductSummary = Pick<
  Prenda,
  "id" | "slug" | "name" | "basePrice" | "descuento" | "isLastDrop" | "images" | "variants"
>;

/** El detalle suma lo que la grilla no necesita: descripción, composición y categoría. */
export type ProductDetail = ProductSummary &
  Pick<Prenda, "description" | "composicion" | "lineaId" | "category">;

function resumen(p: Prenda): ProductSummary {
  const { id, slug, name, basePrice, descuento, isLastDrop, images, variants } = p;
  return { id, slug, name, basePrice, descuento, isLastDrop, images, variants };
}

/** Todas las prendas publicadas. Alimenta la grilla de Shop. */
export async function getActiveProducts(): Promise<ProductSummary[]> {
  return PRENDAS.map(resumen);
}

/** La línea del último drop: su nombre y todas sus prendas publicadas. */
export type LineaDelDrop = {
  /** El nombre que se muestra en vertical al costado. */
  nombre: string;
  /** Una prenda por color, en orden estable. */
  prendas: ProductSummary[];
};

/**
 * Qué muestra Last Drop: la línea marcada como drop (las dos camperas juntas, porque
 * nombre, talles y precio son los mismos y solo cambia el color). Si no hubiera ninguna,
 * cae a la prenda marcada `isLastDrop`, y si tampoco, a la primera publicada.
 */
export async function getLineaDelDrop(): Promise<LineaDelDrop | null> {
  const linea = LINEAS.find((l) => l.esLastDrop);
  const deLaLinea = linea ? PRENDAS.filter((p) => p.lineaId === linea.id) : [];
  if (linea && deLaLinea.length > 0) {
    return { nombre: linea.nombre, prendas: deLaLinea.map(resumen) };
  }
  const prenda = PRENDAS.find((p) => p.isLastDrop) ?? PRENDAS[0];
  return prenda ? { nombre: prenda.name, prendas: [resumen(prenda)] } : null;
}

/** Una prenda por su slug, para la página de detalle. */
export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const p = PRENDAS.find((prenda) => prenda.slug === slug);
  if (!p) return null;
  return {
    ...resumen(p),
    description: p.description,
    composicion: p.composicion,
    lineaId: p.lineaId,
    category: p.category,
  };
}

/** Otras prendas para "Más prendas". Excluye la que se está mirando. */
export async function getOtherActiveProducts(
  slugExcluido: string,
  cuantas = 3,
): Promise<ProductSummary[]> {
  return PRENDAS.filter((p) => p.slug !== slugExcluido)
    .slice(0, cuantas)
    .map(resumen);
}

/**
 * Un color de la línea, para el selector de la ficha. Los colores de la prenda que se está
 * mirando cambian el talle sin recargar; los de otra prenda de la línea son un link.
 */
export type ColorDeLinea = {
  color: string;
  slug: string;
  /** True si el color es de la prenda que se está mirando. */
  esDeEstaPrenda: boolean;
  /** Si queda algo para comprar de ese color. */
  hayStock: boolean;
};

/** Los colores de toda la línea. Lista vacía si no hay nada que elegir. */
export async function getColoresDeLaLinea(
  lineaId: string | null,
  slugActual: string,
): Promise<ColorDeLinea[]> {
  if (!lineaId) return [];

  const colores: ColorDeLinea[] = [];
  for (const prenda of PRENDAS.filter((p) => p.lineaId === lineaId)) {
    for (const variante of prenda.variants) {
      const yaEsta = colores.find((c) => c.color === variante.color && c.slug === prenda.slug);
      if (yaEsta) {
        yaEsta.hayStock = yaEsta.hayStock || variante.stock > 0;
        continue;
      }
      colores.push({
        color: variante.color,
        slug: prenda.slug,
        esDeEstaPrenda: prenda.slug === slugActual,
        hayStock: variante.stock > 0,
      });
    }
  }

  // Con un solo color no hay nada que elegir.
  return colores.length > 1 ? colores : [];
}
