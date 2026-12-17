/**
 * Apariencia de las páginas: lo que la marca cambia desde el panel (Configuración >
 * Apariencia) sin tocar el código. Por ahora, el encabezado del shop.
 *
 * Este archivo no habla con la base: solo tiene los tipos y los valores por defecto, para
 * que lo puedan importar tanto el servidor como los componentes del panel.
 */

/** Una foto de fondo y el punto que tiene que quedar siempre a la vista. */
export type FotoDeFondo = {
  url: string;
  /** Posición CSS en porcentajes, por ejemplo "50% 54%": dónde está lo importante. */
  foco: string;
};

export type AparienciaShop = {
  /** El título grande de abajo a la izquierda. */
  titulo: string;
  /** El texto chico de abajo a la derecha, arriba del código. Vacío = no se muestra. */
  textoChico: string;
  /** El texto grande de abajo a la derecha. Vacío = no se muestra. */
  codigo: string;
  /** La foto para pantallas de 640px o más (tablet y compu). */
  fotoCompu: FotoDeFondo;
  /** La foto para celular (menos de 640px). */
  fotoCelu: FotoDeFondo;
  /** Ids de las prendas en el orden elegido. Las que no están van primero. */
  ordenPrendas: string[];
  /** Si la foto de cada una la subió la marca (true) o es la original del sitio. */
  subidas: { compu: boolean; celu: boolean };
};

export type CualFoto = "compu" | "celu";

export const SHOP_POR_DEFECTO = {
  titulo: "Shop",
  textoChico: "Llegó el verano",
  codigo: "SS27",
  fotoCompu: { url: "/brand/shop/cartel-cielo-hd.jpg", foco: "50.5% 54%" },
  fotoCelu: { url: "/brand/shop/cartel-vertical-hd.jpg", foco: "56% 60%" },
} as const;

/** "50% 54%" válido, con números entre 0 y 100. Cualquier otra cosa vuelve al centro. */
export function focoValido(foco: unknown): string {
  if (typeof foco !== "string") return "50% 50%";
  const m = /^(\d{1,3}(?:\.\d+)?)% (\d{1,3}(?:\.\d+)?)%$/.exec(foco.trim());
  if (!m) return "50% 50%";
  const x = Math.min(100, Math.max(0, Number(m[1])));
  const y = Math.min(100, Math.max(0, Number(m[2])));
  return `${x}% ${y}%`;
}
