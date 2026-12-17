/**
 * Las colecciones (tandas) que se ven en /colecciones, como carpetas.
 *
 * Se editan desde el panel (Configuración > Apariencia > Colecciones) y se guardan en la
 * base (ver `lib/queries/colecciones.ts`). Lo de acá abajo son las tandas **por defecto**:
 * lo que se ve mientras nadie guardó nada desde el panel.
 *
 * Van ordenadas de la más nueva a la más vieja: la primera de la lista es "lo último".
 * `estado: "proximamente"` la muestra como carpeta cerrada. Cada foto lleva su medida real
 * (ancho y alto), para mostrarla con su proporción original, sin recortar.
 */
export type FotoDeColeccion = {
  src: string;
  alt: string;
  tipo: "foto" | "prenda";
  ancho: number;
  alto: number;
};

export type Tanda = {
  slug: string;
  nombre: string;
  /** El lema de la tanda, debajo del nombre. */
  bajada: string;
  estado: "disponible" | "proximamente";
  /** Foto de tapa de la carpeta. Vacía: la carpeta va en negro. */
  portada: string;
  fotos: FotoDeColeccion[];
};

export const TANDAS_POR_DEFECTO: Tanda[] = [
  {
    slug: "tanda-2",
    nombre: "Tanda 2",
    bajada: "SS27 · Próximamente",
    estado: "proximamente",
    portada: "/brand/shop/verano-ss27-hd.jpg",
    fotos: [],
  },
  {
    slug: "tanda-1",
    nombre: "Tanda 1",
    bajada: "Campera Cropeada Cypher · Rosa y Roja",
    estado: "disponible",
    portada: "/brand/hero-cruce-hd.jpg",
    fotos: [
      {
        src: "/brand/hero-cruce-hd.jpg",
        alt: "Campera rosa y roja, cruzando la calle",
        tipo: "foto",
        ancho: 2896,
        alto: 2172,
      },
      {
        src: "/brand/prendas/campera-roja-frente.webp",
        alt: "Campera Cropeada Cypher roja, de frente",
        tipo: "prenda",
        ancho: 900,
        alto: 1080,
      },
      {
        src: "/brand/lookbook/campana/campana-01-grafiti.jpg",
        alt: "Campera roja y rosa contra un muro con grafiti, de noche",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/prenda-frente.webp",
        alt: "Campera Cropeada Cypher rosa, de frente",
        tipo: "prenda",
        ancho: 820,
        alto: 904,
      },
      {
        src: "/brand/lookbook/campana/campana-02-skatepark-roja.jpg",
        alt: "Campera roja, sentado junto a una rampa del skatepark",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/lookbook/campana/chica-escalera.jpg",
        alt: "Campera roja y rosa en la escalera, con la bandera de Uruguay",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/prendas/campera-roja-espalda.png",
        alt: "Campera Cropeada Cypher roja, de espalda",
        tipo: "prenda",
        ancho: 900,
        alto: 1080,
      },
      {
        src: "/brand/lookbook/campana/campana-03-pared.jpg",
        alt: "Campera roja y rosa contra una pared, en la calle",
        tipo: "foto",
        ancho: 1600,
        alto: 1200,
      },
      {
        src: "/brand/lookbook/campana/campana-04-acostados.jpg",
        alt: "Campera rosa y roja, acostados en el skatepark",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/prenda-espalda.webp",
        alt: "Campera Cropeada Cypher rosa, de espalda",
        tipo: "prenda",
        ancho: 770,
        alto: 891,
      },
      {
        src: "/brand/lookbook/campana/chica-cartel.jpg",
        alt: "Campera roja y rosa junto a un cartel de no estacionar",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/lookbook/campana/campana-05-detalle.jpg",
        alt: "Detalle de la campera roja y la rosa, al sol",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
      {
        src: "/brand/lookbook/campana/campana-06-skatepark-pareja.jpg",
        alt: "Campera roja y rosa, sentados en el skatepark",
        tipo: "foto",
        ancho: 1200,
        alto: 1600,
      },
    ],
  },
];

/** La tanda más nueva que ya se puede abrir: a donde llevan "Ir a lo último" y "Ver fotos". */
export function tandaMasNueva(tandas: Tanda[]): Tanda | undefined {
  return tandas.find((t) => t.estado === "disponible" && t.fotos.length > 0);
}
