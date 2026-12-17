import type { CSSProperties } from "react";
import Link from "next/link";

import { Precio } from "@/components/Precio";

import { ProductShot } from "@/components/ProductShot";
import type { ProductSummary } from "@/lib/queries/products";
import { estaAgotada } from "@/lib/stock";

type ProductCardProps = {
  product: ProductSummary;
  /** Si viene, toda la tarjeta linkea ahí. Sin href queda como bloque, que es como la usa Last Drop. */
  href?: string;
  /** Anchos que va a ocupar la imagen, para que next/image pida el tamaño justo. */
  sizes?: string;
  priority?: boolean;
  /**
   * Nivel del nombre de la prenda. En la grilla de /shop la tarjeta cuelga directo del
   * `h1` de la página, así que el nombre es `h2`; dentro de "Más prendas", que ya es un
   * `h2`, baja a `h3`. Saltar un nivel rompe la navegación por encabezados.
   */
  headingLevel?: "h2" | "h3";
  className?: string;
  /** Para la animación de entrada del shop (el retraso de cada tarjeta). */
  style?: CSSProperties;
};

/**
 * Ancho real de una tarjeta en la grilla de /shop, descontando el padding de la página
 * (24px, 56px desde sm) y los gaps de 32px entre columnas. Un `33vw` pelado le pide al
 * navegador ~59px más de los que la tarjeta ocupa, y en los saltos del srcset eso alcanza
 * para subir un escalón entero de imagen.
 */
const SIZES_GRILLA =
  "(min-width: 1024px) calc(33.33vw - 59px), (min-width: 640px) calc(50vw - 72px), calc(100vw - 48px)";

/**
 * Tarjeta de producto: sin borde ni fondo, solo la prenda recortada con su sombra y el
 * nombre abajo a la izquierda (design/03-shop.png).
 */
export function ProductCard({
  product,
  href,
  sizes = SIZES_GRILLA,
  priority = false,
  headingLevel: Nombre = "h3",
  className = "",
  style,
}: ProductCardProps) {
  const agotada = estaAgotada(product.variants);
  const contenido = (
    <>
      <ProductShot
        product={product}
        sizes={sizes}
        priority={priority}
        className="aspect-[5/6] w-full"
      />

      <Nombre className="text-product mt-5 uppercase">{product.name}</Nombre>
      <Precio
        centesimos={product.basePrice}
        descuento={product.descuento}
        className="mt-1 opacity-80"
      />
      {/* En el shop la prenda agotada se ve igual, con su color: solo lo dice el texto. */}
      {agotada ? (
        <p className="mt-2 text-[15px] leading-none font-extrabold tracking-[0.08em] text-rojo uppercase">
          Agotada
        </p>
      ) : null}
    </>
  );

  // El `group` va en el elemento que envuelve las imágenes, si no el cross-fade del hover
  // no se dispara: cuando hay link, ese elemento es el link.
  return href ? (
    <article className={className} style={style}>
      <Link href={href} className="group block">
        {contenido}
      </Link>
    </article>
  ) : (
    <article className={`group ${className}`} style={style}>
      {contenido}
    </article>
  );
}
