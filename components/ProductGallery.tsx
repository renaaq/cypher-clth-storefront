"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { ProductDetail } from "@/lib/queries/products";

type Imagen = ProductDetail["images"][number];

type ProductGalleryProps = {
  images: Imagen[];
  productName: string;
};

// La misma sombra que las tarjetas (ver ProductShot).
const SOMBRA = "drop-shadow-[0_30px_34px_rgba(11,11,15,0.22)]";

// En desktop la galería es una columna de imágenes grandes; en mobile, un carril.
const SIZES = "(min-width: 1024px) 600px, 86vw";

const NOMBRE_DE_VISTA: Record<string, string> = {
  FRONT: "Frente",
  BACK: "Espalda",
  DETAIL: "Detalle",
};

/**
 * Galería del detalle, rediseñada en T11.
 *
 * Desktop: las imágenes una debajo de la otra, grandes, sin miniaturas. La información de
 * al lado va sticky, así que la galería es lo que se recorre.
 *
 * Mobile: carril horizontal con scroll-snap donde la siguiente imagen asoma a la derecha,
 * que es lo que hace entender que hay más sin tener que dibujar puntitos. Debajo, el
 * contador "1 / 2 · FRENTE", que se actualiza mirando qué lámina está centrada.
 */
export function ProductGallery({ images, productName }: ProductGalleryProps) {
  // El frente primero y la espalda después; el resto queda en el orden que traiga la base.
  const orden = ["FRONT", "BACK"];
  const laminas = [...images].sort(
    (a, b) =>
      (orden.indexOf(a.kind) === -1 ? orden.length : orden.indexOf(a.kind)) -
      (orden.indexOf(b.kind) === -1 ? orden.length : orden.indexOf(b.kind)),
  );

  const [visible, setVisible] = useState(0);
  const carrilRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const carril = carrilRef.current;
    if (!carril || laminas.length < 2) {
      return;
    }

    // El contador sale de qué lámina está más cerca del centro del carril, que es lo que
    // el scroll-snap termina dejando visible.
    function alScrollear() {
      if (!carril) return;
      const centro = carril.scrollLeft + carril.clientWidth / 2;
      const hijos = [...carril.children] as HTMLElement[];
      let masCerca = 0;
      let distanciaMinima = Infinity;
      hijos.forEach((hijo, i) => {
        const d = Math.abs(hijo.offsetLeft + hijo.clientWidth / 2 - centro);
        if (d < distanciaMinima) {
          distanciaMinima = d;
          masCerca = i;
        }
      });
      setVisible(masCerca);
    }

    carril.addEventListener("scroll", alScrollear, { passive: true });
    return () => carril.removeEventListener("scroll", alScrollear);
  }, [laminas.length]);

  if (laminas.length === 0) {
    // Mismo placeholder que la grilla: el fondo sale del color de texto heredado.
    return (
      <div className="flex aspect-[5/6] w-full items-center justify-center bg-current/8">
        <span className="text-label uppercase opacity-60">[Foto de la prenda]</span>
      </div>
    );
  }

  const actual = laminas[visible] ?? laminas[0];

  return (
    <div>
      {/*
        Una sola lista para los dos layouts, no dos árboles con `hidden`: duplicar el
        marcado duplicaba también las imágenes y el preload de la primera, que es la
        candidata a LCP de la página. En mobile es un carril con scroll-snap; desde `lg`
        las láminas se apilan. El padding de abajo es para no cortar la sombra.
      */}
      <ul
        ref={carrilRef}
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-12 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {laminas.map((lamina, i) => (
          <li
            key={lamina.url}
            className={`w-[86%] shrink-0 snap-center lg:w-full ${i > 0 ? "lg:mt-6" : ""}`}
          >
            <div className="relative aspect-[5/6] w-full">
              <Image
                src={lamina.url}
                alt={lamina.alt || `${productName}, ${NOMBRE_DE_VISTA[lamina.kind] ?? "vista"}`}
                fill
                sizes={SIZES}
                priority={i === 0}
                className={`object-contain ${SOMBRA}`}
              />
            </div>
          </li>
        ))}
      </ul>

      {/* El contador es del carril: apiladas, la posición se ve sola. */}
      {laminas.length > 1 && actual ? (
        <p className="text-label uppercase opacity-60 lg:hidden" aria-live="polite">
          {visible + 1} / {laminas.length} · {NOMBRE_DE_VISTA[actual.kind] ?? "Vista"}
        </p>
      ) : null}
    </div>
  );
}
