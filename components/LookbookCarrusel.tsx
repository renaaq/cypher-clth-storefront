"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** Una foto del carrusel. `src` es la ruta completa: no todas viven en la misma carpeta. */
export type FotoDeCampana = { src: string; alt: string };

/** Cada cuánto pasa sola. */
const CADA_MS = 5000;

/** Cuánto tiene que recorrer el dedo para que cuente como gesto y no como un toque. */
const UMBRAL_DEL_DEDO = 40;

/**
 * El carrusel de fotos de campaña del lookbook.
 *
 * **No linkea a ninguna prenda y no tiene pie.** Son fotos de campaña: hay una escena, un
 * lugar y dos personas, y en casi todas aparecen los dos colores, así que no hay una prenda
 * a la que apuntar. Un pie con nombre y precio convertiría la campaña en una vidriera, que
 * es justo lo que la sección no es.
 *
 * Se para con el mouse encima **y con el foco adentro**: quien navega con teclado no puede
 * hacer hover, y un carrusel que sigue girando mientras se tabulea por sus puntos es
 * imposible de usar.
 *
 * Con `prefers-reduced-motion: reduce` no avanza solo y no hay cruce: se queda en la
 * primera y los puntos siguen funcionando. Eso se decide **en JS y no solo en CSS**, porque
 * lo que molesta no es el fundido, es que la imagen cambie sola.
 */
const MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";

/**
 * Si quien mira pidió menos movimiento.
 *
 * Va con `useSyncExternalStore` y no con estado más efecto por dos razones. Una: una media
 * query es exactamente lo que este hook viene a leer, una fuente de verdad que está afuera
 * de React y que puede cambiar **sin recargar** —se activa desde el sistema operativo y el
 * carrusel tiene que frenar ahí mismo—. Dos: leerla con `setState` adentro de un efecto es
 * un render de más con el valor equivocado, y es lo que marca
 * `react-hooks/set-state-in-effect`.
 *
 * En el servidor devuelve `false`: no hay media query que consultar, y asumir que no se
 * pidió menos movimiento hace que el HTML coincida con el del navegador más común.
 */
function useMenosMovimiento(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const consulta = window.matchMedia(MENOS_MOVIMIENTO);
      consulta.addEventListener("change", avisar);
      return () => consulta.removeEventListener("change", avisar);
    },
    () => window.matchMedia(MENOS_MOVIMIENTO).matches,
    () => false,
  );
}

/** Evento con el que las flechas de los costados del lookbook mueven el carrusel. */
export const EVENTO_MOVER = "lookbook:mover";

/** Cuántas fotos se asoman detrás de la de adelante, como un mazo. */
const ASOMAN = 3;

/**
 * Carrusel del lookbook como un mazo de fotos: la de adelante entera y detrás, corridas a
 * la izquierda, se asoman las que siguen. Al pasar, la de adelante se va difuminando hacia
 * arriba y a la derecha y la de atrás pasa al frente. Cambia sola cada 5 s, se frena con el
 * mouse encima, se desliza con el dedo y la mueven las flechas de CYPHER de los costados.
 */
export function LookbookCarrusel({ fotos }: { fotos: FotoDeCampana[] }) {
  const n = fotos.length;
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const inicioDelDedo = useRef<number | null>(null);
  const quieto = useMenosMovimiento();

  useEffect(() => {
    if (quieto || pausado || n < 2) return;
    const timer = setInterval(() => setActual((i) => (i + 1) % n), CADA_MS);
    return () => clearInterval(timer);
  }, [quieto, pausado, n]);

  useEffect(() => {
    function onMover(e: Event) {
      const pasos = (e as CustomEvent<number>).detail ?? 1;
      setActual((i) => (i + pasos + n) % n);
    }
    window.addEventListener(EVENTO_MOVER, onMover);
    return () => window.removeEventListener(EVENTO_MOVER, onMover);
  }, [n]);

  function mover(pasos: number) {
    setActual((i) => (i + pasos + n) % n);
  }

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos de campaña"
      className="relative aspect-[4/5] [--paso-mazo:7px] min-[860px]:row-span-2 min-[860px]:[--paso-mazo:14px]"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onTouchStart={(e) => {
        setPausado(true);
        inicioDelDedo.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const fin = e.changedTouches[0]?.clientX;
        const inicio = inicioDelDedo.current;
        if (fin !== undefined && inicio !== null) {
          const recorrido = fin - inicio;
          if (Math.abs(recorrido) > UMBRAL_DEL_DEDO) mover(recorrido < 0 ? 1 : -1);
        }
        inicioDelDedo.current = null;
        setPausado(false);
      }}
    >
      {fotos.map((foto, i) => {
        // Posición en el mazo: 0 adelante, 1..ASOMAN detrás, n-1 la que se acaba de ir.
        const pos = (i - actual + n) % n;
        const seVa = pos === n - 1 && n > ASOMAN + 1;
        const atras = Math.min(pos, ASOMAN);
        const estilo = seVa
          ? {
              transform: "translate(14%, -12%) rotate(2deg) scale(1.02)",
              opacity: 0,
              filter: "blur(14px)",
              zIndex: 20,
            }
          : {
              transform: `translateX(calc(var(--paso-mazo) * ${-atras})) scale(${1 - atras * 0.035})`,
              opacity: pos <= ASOMAN ? 1 : 0,
              filter: pos === 0 ? "none" : `brightness(${0.62 - atras * 0.1})`,
              zIndex: 10 - atras,
            };
        return (
          <div
            key={foto.src}
            aria-hidden={pos !== 0}
            className="absolute inset-0 origin-left overflow-hidden bg-ink shadow-[-10px_0_24px_rgba(0,0,0,0.45)] transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={estilo}
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(min-width: 860px) 62vw, 100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Los puntos, sobre un degradado que los despega de la foto. */}
      <div className="absolute inset-x-0 bottom-0 z-[30] flex justify-center bg-gradient-to-t from-[rgba(11,11,15,0.7)] to-transparent px-4 pt-10 pb-2">
        {fotos.map((foto, i) => {
          const esLaActual = i === actual;
          return (
            <button
              key={foto.src}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ver foto ${i + 1} de ${n}`}
              aria-current={esLaActual}
              className="flex h-11 w-9 items-center justify-center"
            >
              <span
                aria-hidden
                className={`block h-1 bg-cream transition-all duration-300 motion-reduce:transition-none ${
                  esLaActual ? "w-[22px] opacity-100" : "w-2 opacity-45"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
