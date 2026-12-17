import Image from "next/image";

import type { ProductSummary } from "@/lib/queries/products";

type ProductShotProps = {
  product: ProductSummary;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Sin stock: la prenda en gris y tachada con una línea roja. */
  agotada?: boolean;
};

// La sombra de la prenda: un solo lugar, la usan la tarjeta y el Last Drop.
const SOMBRA = "drop-shadow-[0_30px_34px_rgba(11,11,15,0.22)]";

/**
 * La prenda recortada, sin borde ni fondo, con el cross-fade de frente a espalda.
 *
 * Todo en CSS con group-hover, sin estado, así los componentes que la usan siguen siendo
 * Server Components. Si la prenda no tiene imagen BACK no hay contra qué cruzar, así que
 * no se dibuja la segunda capa y el frente se queda quieto.
 */
export function ProductShot({
  product,
  sizes,
  priority = false,
  className = "",
  agotada = false,
}: ProductShotProps) {
  const front = product.images.find((image) => image.kind === "FRONT") ?? product.images[0];
  const back = product.images.find((image) => image.kind === "BACK");

  if (!front) {
    if (agotada) {
      return (
        <div className={`relative flex items-center justify-center bg-current/8 ${className}`}>
          <span className="text-label uppercase opacity-60">[Foto de la prenda]</span>
          <Tachada />
        </div>
      );
    }
    // Prenda sin fotos todavía: se muestra un recuadro. El fondo sale del
    // color de texto heredado: con un gris fijo, sobre ink se volvía invisible.
    return (
      <div className={`flex items-center justify-center bg-current/8 ${className}`}>
        <span className="text-label uppercase opacity-60">[Foto de la prenda]</span>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div className={`absolute inset-0 ${agotada ? "opacity-55 grayscale" : ""}`}>
        <Image
          src={front.url}
          alt={front.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-contain ${SOMBRA} ${
            back ? "transition-opacity duration-500 ease-out group-hover:opacity-0" : ""
          }`}
        />
        {back ? (
          <Image
            src={back.url}
            alt={back.alt}
            fill
            sizes={sizes}
            aria-hidden
            className={`scale-[1.02] object-contain opacity-0 ${SOMBRA} transition-opacity duration-500 ease-out group-hover:opacity-100`}
          />
        ) : null}
      </div>
      {agotada ? <Tachada /> : null}
    </div>
  );
}

/** La línea roja en diagonal que tacha una prenda agotada. Decorativa: el texto dice "Agotada". */
function Tachada() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full text-rojo"
    >
      <line
        x1="8"
        y1="92"
        x2="92"
        y2="8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
