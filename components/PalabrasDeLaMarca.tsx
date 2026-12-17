"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const PALABRAS = [
  {
    nombre: "Superación",
    frase:
      "Empezar desde donde estés, con lo que tengas. No esperamos el momento perfecto ni el lugar ideal: cada tanda nace de hacer con lo que hay y animarse a un poco más. Cada paso, por chico que sea, es parte del camino.",
  },
  {
    nombre: "Creatividad",
    frase:
      "Usar lo que te gusta como herramienta para avanzar. El diseño, la calle, la música y la gente que nos rodea son la materia prima. Cada prenda se piensa desde cero, para que tenga algo propio y no se parezca a nada más.",
  },
  {
    nombre: "Ambición",
    frase:
      "Construir algo propio y dejar una huella. Hacemos pocas prendas, pero cada una con intención, para que quien la lleve sienta que dice algo de sí. Queremos crecer sin olvidarnos de dónde venimos.",
  },
] as const;

/** Cuánto scroll "se queda quieta" la lista mientras se abren las tres frases. */
const RECORRIDO_VH = 170;
/** A qué altura de la pantalla se frena la lista. */
const FRENO_VH = 18;

const MENOS = "(prefers-reduced-motion: reduce)";
const ANCHA = "(min-width: 860px)";
function useAncha() {
  return useSyncExternalStore(
    (avisar) => {
      const q = window.matchMedia(ANCHA);
      q.addEventListener("change", avisar);
      return () => q.removeEventListener("change", avisar);
    },
    () => window.matchMedia(ANCHA).matches,
    () => true,
  );
}
function useMenosMovimiento() {
  return useSyncExternalStore(
    (avisar) => {
      const q = window.matchMedia(MENOS);
      q.addEventListener("change", avisar);
      return () => q.removeEventListener("change", avisar);
    },
    () => window.matchMedia(MENOS).matches,
    () => false,
  );
}

/**
 * Las tres palabras de la marca, que se abren con el scroll.
 *
 * Se scrollea normal hasta que la lista llega arriba en la pantalla; ahí la lista se queda
 * quieta (sticky) y, a medida que se sigue bajando, se abre el espacio debajo de cada
 * palabra con su frase: primero Superación, después Creatividad y después Ambición. Con
 * las tres abiertas la página sigue scrolleando común. Al subir se cierran en orden
 * inverso, y al volver a bajar se abren otra vez.
 * Con movimiento reducido se ven las tres abiertas, sin frenar el scroll.
 */
export function PalabrasDeLaMarca() {
  const caja = useRef<HTMLDivElement>(null);
  const [abiertas, setAbiertas] = useState(0);
  const quieto = useMenosMovimiento();
  // En pantallas angostas las tres frases abiertas no entran quietas en la pantalla: ahí no
  // se frena el scroll y cada frase se abre cuando su palabra pasa por la mitad de abajo.
  const ancha = useAncha();
  const titulos = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    if (quieto) return;
    let cuadro = 0;
    function medir() {
      cuadro = 0;
      const el = caja.current;
      if (!el) return;
      if (!ancha) {
        const linea = window.innerHeight * 0.7;
        setAbiertas(
          titulos.current.filter((t) => t && t.getBoundingClientRect().top < linea).length,
        );
        return;
      }
      const r = el.getBoundingClientRect();
      const freno = (window.innerHeight * FRENO_VH) / 100;
      const recorrido = (window.innerHeight * RECORRIDO_VH) / 100;
      const avance = (freno - r.top) / recorrido;
      const cuantas = avance > 0.66 ? 3 : avance > 0.36 ? 2 : avance > 0.06 ? 1 : 0;
      setAbiertas(cuantas);
    }
    function alScrollear() {
      if (!cuadro) cuadro = requestAnimationFrame(medir);
    }
    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    window.addEventListener("resize", alScrollear);
    return () => {
      window.removeEventListener("scroll", alScrollear);
      window.removeEventListener("resize", alScrollear);
      cancelAnimationFrame(cuadro);
    };
  }, [quieto, ancha]);

  const visibles = quieto ? 3 : abiertas;

  return (
    <div ref={caja} className="relative">
      <div
        className="w-full min-[860px]:max-w-[680px]"
        style={quieto || !ancha ? undefined : { position: "sticky", top: `${FRENO_VH}vh` }}
      >
        <div className="border-b-2 border-ink">
          {PALABRAS.map((palabra, i) => {
            const abierta = i < visibles;
            return (
              <div key={palabra.nombre} className="border-t-2 border-ink">
                <h3
                  ref={(el) => {
                    titulos.current[i] = el;
                  }}
                  className="flex min-h-[72px] items-center py-4 text-[clamp(30px,1rem+2.6vw,44px)] leading-[1.1] font-extrabold uppercase"
                >
                  {palabra.nombre}
                </h3>
                {/* El espacio se abre con la transición de grid-template-rows de 0fr a 1fr. */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none"
                  style={{ gridTemplateRows: abierta ? "1fr" : "0fr", opacity: abierta ? 1 : 0 }}
                >
                  <p className="overflow-hidden text-[16px] leading-[1.55] min-[860px]:text-[18px]">
                    <span className="block max-w-[52ch] pb-7">{palabra.frase}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* El recorrido durante el cual la lista queda quieta mientras se abren las frases. */}
      {quieto || !ancha ? null : <div aria-hidden style={{ height: `${RECORRIDO_VH}vh` }} />}
    </div>
  );
}
