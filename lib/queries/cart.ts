"use server";

import { PRENDAS } from "@/lib/demo/catalogo";
import type { LineaGuardada } from "@/lib/carrito";
import { conDescuento } from "@/lib/precio";

/**
 * Una línea del carrito ya resuelta contra el catálogo.
 *
 * El precio, el stock y el nombre salen siempre del servidor, nunca de lo guardado en el
 * navegador: el cliente no decide sobre stock ni sobre plata.
 */
export type LineaResuelta = {
  variantId: string;
  /** Ya ajustada al stock disponible. */
  cantidad: number;
  /** True si hubo que bajarla porque quedaba menos de lo que había en el carrito. */
  ajustada: boolean;
  cantidadPedida: number;
  /** Stock en 0, variante borrada o prenda despublicada: se ve, pero no se cobra. */
  agotada: boolean;
  stock: number;
  nombre: string;
  slug: string | null;
  talle: string;
  color: string;
  /** En centésimos. Se muestra con formatPrice(). */
  precioUnitario: number;
  imagen: { url: string; alt: string } | null;
};

/** Revalida el carrito guardado en el navegador contra el catálogo. */
export async function resolverCarrito(lineas: LineaGuardada[]): Promise<LineaResuelta[]> {
  return lineas.map((linea): LineaResuelta => {
    const prenda = PRENDAS.find((p) => p.variants.some((v) => v.id === linea.variantId));
    const variante = prenda?.variants.find((v) => v.id === linea.variantId);

    if (!prenda || !variante) {
      return {
        variantId: linea.variantId,
        cantidad: 0,
        ajustada: false,
        cantidadPedida: linea.cantidad,
        agotada: true,
        stock: 0,
        nombre: linea.etiqueta.nombre,
        slug: null,
        talle: linea.etiqueta.talle,
        color: "",
        precioUnitario: 0,
        imagen: null,
      };
    }

    const cantidad = Math.min(linea.cantidad, variante.stock);
    const frente = prenda.images.find((i) => i.kind === "FRONT") ?? prenda.images[0] ?? null;

    return {
      variantId: variante.id,
      cantidad,
      ajustada: variante.stock > 0 && cantidad < linea.cantidad,
      cantidadPedida: linea.cantidad,
      agotada: variante.stock === 0,
      stock: variante.stock,
      nombre: prenda.name,
      slug: prenda.slug,
      talle: variante.size,
      color: variante.color,
      precioUnitario: conDescuento(variante.price ?? prenda.basePrice, prenda.descuento),
      imagen: frente ? { url: frente.url, alt: frente.alt } : null,
    };
  });
}
