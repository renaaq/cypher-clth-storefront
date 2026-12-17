/**
 * Catálogo de demostración.
 *
 * En la tienda real las prendas salen de Postgres (Neon) a través de Prisma. En este
 * repositorio público la base no existe: las consultas de `lib/queries` leen de acá, con
 * la misma forma de datos, así que los componentes son los mismos que en producción.
 *
 * Precios en centésimos (249000 = $ 2.490), como en la base real.
 */

export type ImageKind = "FRONT" | "BACK" | "DETAIL";

export type Imagen = { url: string; alt: string; kind: ImageKind; position: number };

export type Variante = {
  id: string;
  sku: string;
  size: string;
  color: string;
  stock: number;
  /** null: usa el precio base de la prenda. */
  price: number | null;
};

export type Prenda = {
  id: string;
  slug: string;
  name: string;
  description: string;
  composicion: string | null;
  basePrice: number;
  /** Porcentaje de descuento, 0 si no tiene. */
  descuento: number;
  isLastDrop: boolean;
  lineaId: string | null;
  category: { slug: string; name: string };
  images: Imagen[];
  variants: Variante[];
};

export type Linea = { id: string; nombre: string; esLastDrop: boolean };

const TALLES = ["S", "M", "L", "XL"] as const;

function variantes(
  prefijo: string,
  color: string,
  stock: readonly [number, number, number, number],
): Variante[] {
  return TALLES.map((size, i) => ({
    id: `${prefijo}-${size.toLowerCase()}`,
    sku: `${prefijo.toUpperCase()}-${color.slice(0, 3).toUpperCase()}-${size}`,
    size,
    color,
    stock: stock[i],
    price: null,
  }));
}

export const LINEAS: Linea[] = [
  { id: "linea-campera-cropeada", nombre: "Campera Cropeada Cypher", esLastDrop: true },
];

export const PRENDAS: Prenda[] = [
  {
    id: "prenda-campera-rosa",
    slug: "campera-cropeada-cypher-rosa",
    name: "Campera Cropeada Cypher Rosa",
    description:
      "Campera cropeada teñida en rosa, con el emblema bordado en la espalda. Corte holgado.",
    composicion: "100% algodón",
    basePrice: 249000,
    descuento: 0,
    isLastDrop: true,
    lineaId: "linea-campera-cropeada",
    category: { slug: "camperas", name: "Camperas" },
    images: [
      {
        url: "/brand/prenda-frente.webp",
        alt: "Campera Cypher rosa de frente",
        kind: "FRONT",
        position: 0,
      },
      {
        url: "/brand/prenda-espalda.webp",
        alt: "Campera Cypher rosa de espalda",
        kind: "BACK",
        position: 1,
      },
    ],
    variants: variantes("campera-rosa", "Rosa", [3, 6, 5, 2]),
  },
  {
    id: "prenda-campera-roja",
    slug: "campera-cropeada-cypher-roja",
    name: "Campera Cropeada Cypher Roja",
    description:
      "La misma campera cropeada, en rojo. Emblema bordado en la espalda y corte holgado.",
    composicion: "100% algodón",
    basePrice: 249000,
    descuento: 0,
    isLastDrop: false,
    lineaId: "linea-campera-cropeada",
    category: { slug: "camperas", name: "Camperas" },
    images: [
      {
        url: "/brand/prendas/campera-roja-frente.webp",
        alt: "Campera Cypher roja de frente",
        kind: "FRONT",
        position: 0,
      },
      {
        url: "/brand/prendas/campera-roja-espalda.png",
        alt: "Campera Cypher roja de espalda",
        kind: "BACK",
        position: 1,
      },
    ],
    // L agotado a propósito, para que la demo muestre el estado "Agotada" de un talle.
    variants: variantes("campera-roja", "Rojo", [2, 4, 0, 1]),
  },
  {
    id: "prenda-canguro-negro",
    slug: "canguro-cypher-negro",
    name: "Canguro Cypher Negro",
    description: "Canguro de frisa pesada con capucha y bolsillo delantero.",
    composicion: "80% algodón, 20% poliéster",
    basePrice: 189000,
    descuento: 15,
    isLastDrop: false,
    lineaId: null,
    category: { slug: "buzos", name: "Buzos" },
    images: [
      {
        url: "/brand/prendas/canguro-negro-frente.webp",
        alt: "Canguro Cypher negro de frente",
        kind: "FRONT",
        position: 0,
      },
    ],
    variants: variantes("canguro-negro", "Negro", [5, 5, 3, 0]),
  },
];
