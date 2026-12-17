import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

import { SiteNav } from "@/components/SiteNav";

/*
 * Portada con dos fotos según la orientación de la pantalla.
 *
 * - Pantalla horizontal (compu, tablet acostada): la foto del cruce de lado a lado. Es la
 *   versión ampliada x2 con IA (EDSR, 2896×2172), así no se ve borrosa en 1920 ni en 2560.
 * - Pantalla vertical (celular): con la foto del cruce en `cover` solo entraba la chica del
 *   medio. Se usa una foto vertical de la campaña.
 *
 * En las dos, de los pies para abajo la foto se desenfoca y se desvanece para empalmar sin
 * línea con Last Drop (ver Portada.tsx, que pone el fondo compartido y el oscurecido).
 */

const CRUCE = { src: "/brand/hero-cruce-hd.jpg", ancho: 2896, alto: 2172 };
const VERTICAL = { src: "/brand/lookbook/campana/chica-escalera.jpg" };

/* Dónde están los pies, medido desde abajo, en % del alto de cada foto, con un margen. */
const PIES_CRUCE = 11; // pies a 141px de 1086 = 13%, por 0,85
const PIES_VERTICAL = 8.5; // pies a ~160px de 1600 = 10%, por 0,85

const nitida = (pies: number) =>
  `linear-gradient(to bottom, #000 calc(100% - ${pies}%), transparent calc(100% - ${(pies * 0.15).toFixed(2)}%))`;
const banda = (pies: number) =>
  `linear-gradient(to bottom, transparent calc(100% - ${(pies * 1.08).toFixed(2)}%), #000 calc(100% - ${(pies * 0.69).toFixed(2)}%), transparent 100%)`;

/* El borde de abajo del hero siempre se desvanece, pase lo que pase con la foto. */
const DESVANECIDO_CAJA =
  "linear-gradient(to bottom, #000 calc(100% - 80px), transparent calc(100% - 4px))";

function mascara(...capas: string[]) {
  const valor = capas.join(", ");
  return capas.length > 1
    ? {
        maskImage: valor,
        WebkitMaskImage: valor,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }
    : { maskImage: valor, WebkitMaskImage: valor };
}

export function Intro() {
  return (
    <section className="relative z-10 h-[var(--alto-hero)] w-full overflow-hidden text-cream">
      {/*
        ── Horizontal (compu, tablet acostada): la foto del cruce de lado a lado.

        Ocupa todo el ancho y, si la pantalla es más alta que ancha en proporción, todo el
        alto (como un cover). Va apoyada abajo, para que los pies queden cerca del borde, y
        si en una pantalla muy apaisada las cabezas quedarían debajo del nav, la foto baja
        lo justo para que las cabezas arranquen a 110px del borde de arriba. Lo que baja se
        pierde por abajo, y lo cubre el desvanecido de la caja (no queda línea).

        Las cabezas están a un 70% de la foto contando desde abajo (la más alta arranca
        cerca del píxel 330 de 1086).
      */}
      <div
        aria-hidden
        className="absolute inset-0 portrait:hidden"
        style={{
          maskImage: DESVANECIDO_CAJA,
          WebkitMaskImage: DESVANECIDO_CAJA,
        }}
      >
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={
            {
              "--alto-foto": `max(${(CRUCE.alto / CRUCE.ancho) * 100}vw, var(--alto-hero))`,
              width: `calc(var(--alto-foto) * ${CRUCE.ancho / CRUCE.alto})`,
              height: "var(--alto-foto)",
              bottom: "min(0px, calc(var(--alto-hero) - 0.7 * var(--alto-foto) - 110px))",
            } as CSSProperties
          }
        >
          <Image
            src={CRUCE.src}
            alt=""
            fill
            priority
            sizes="max(100vw, 133vh)"
            quality={92}
            className="object-cover"
            style={mascara(nitida(PIES_CRUCE))}
          />
          <Image
            src={CRUCE.src}
            alt=""
            fill
            sizes="max(100vw, 133vh)"
            quality={40}
            className="object-cover"
            style={{ filter: "blur(14px)", ...mascara(banda(PIES_CRUCE)) }}
          />
        </div>
      </div>

      {/* ── Vertical (celular) ─────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 landscape:hidden">
        <Image
          src={VERTICAL.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={92}
          className="object-cover object-[50%_100%]"
          style={mascara(nitida(PIES_VERTICAL))}
        />
        <Image
          src={VERTICAL.src}
          alt=""
          fill
          sizes="100vw"
          quality={40}
          className="object-cover object-[50%_100%]"
          style={{ filter: "blur(14px)", ...mascara(banda(PIES_VERTICAL)) }}
        />
      </div>

      {/*
        Velo de arriba: hace legibles el nav y el logo sobre la foto nítida (medido: sin él,
        "SHOP" y el logo quedaban por debajo de 3:1). Tinta al 58% hasta 160px y se abre.
      */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[280px]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(11,11,15,0.58) 0, rgba(11,11,15,0.52) 160px, rgba(11,11,15,0) 100%)",
        }}
      />

      <SiteNav variant="overlay" />

      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <Link
          href="/shop"
          className="text-cta pointer-events-auto flex h-14 items-center border border-cream bg-[rgba(11,11,15,0.25)] px-11 uppercase transition-colors hover:bg-cream hover:text-ink"
        >
          Ir al shop
        </Link>
      </div>
    </section>
  );
}
