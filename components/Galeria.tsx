"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Flecha } from "@/components/Flecha";
import type { FotoDeColeccion } from "@/lib/colecciones";

/**
 * Galería de una colección: las fotos en fila, a todo el ancho de la pantalla, grandes y
 * con su proporción original (sin recortar). Planas, sin efecto 3D ni bordes.
 *
 * La rueda del mouse (o el trackpad) corre la fila de costado; en el celular se desliza
 * con el dedo; también con las flechas del teclado y las de CYPHER a los costados. Cada
 * foto se frena centrada.
 */
export function Galeria({ fotos }: { fotos: FotoDeColeccion[] }) {
  const fila = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);

  // Rueda vertical → movimiento horizontal, sin scrollear la página.
  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      el!.scrollBy({ left: e.deltaY * 1.4 });
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Cuál está en el centro, para el contador.
  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setActual(Number((e.target as HTMLElement).dataset.indice));
        }
      },
      { root: el, rootMargin: "0px -45% 0px -45%" },
    );
    el.querySelectorAll("[data-indice]").forEach((n) => observador.observe(n));
    return () => observador.disconnect();
  }, []);

  function ir(delta: number) {
    const el = fila.current;
    const destino = el?.querySelector<HTMLElement>(`[data-indice="${actual + delta}"]`);
    destino?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") ir(1);
      if (e.key === "ArrowLeft") ir(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="relative flex h-full w-full flex-col">
      <div
        ref={fila}
        className="galeria-fila flex min-h-0 flex-1 snap-x snap-mandatory items-center gap-6 overflow-x-auto overflow-y-hidden px-[10vw] sm:gap-10"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Fotos de la colección"
        tabIndex={0}
      >
        {fotos.map((foto, i) => (
          <figure
            key={foto.src}
            data-indice={i}
            className="relative m-0 h-[min(72vh,100%)] shrink-0 snap-center"
            style={{ aspectRatio: `${foto.ancho} / ${foto.alto}`, maxWidth: "80vw" }}
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              priority={i < 2}
              sizes={`${Math.round((72 * foto.ancho) / foto.alto)}vh`}
              quality={85}
              className={
                foto.tipo === "foto"
                  ? "object-contain"
                  : "object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.55)]"
              }
              draggable={false}
            />
          </figure>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-center gap-8 pt-4 pb-8 text-cream">
        <button
          type="button"
          onClick={() => ir(-1)}
          disabled={actual === 0}
          aria-label="Foto anterior"
          className="flex h-12 w-20 items-center justify-center disabled:opacity-30"
        >
          <Flecha direccion="izquierda" className="w-7" />
        </button>
        <p className="text-label min-w-[5ch] text-center uppercase" aria-live="polite">
          {actual + 1} / {fotos.length}
        </p>
        <button
          type="button"
          onClick={() => ir(1)}
          disabled={actual === fotos.length - 1}
          aria-label="Foto siguiente"
          className="flex h-12 w-20 items-center justify-center disabled:opacity-30"
        >
          <Flecha direccion="derecha" className="w-7" />
        </button>
      </div>
    </div>
  );
}
