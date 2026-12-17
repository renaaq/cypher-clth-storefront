"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "next/navigation";

import { CarpetaIcon, CloseIcon } from "@/components/icons";
import { Galeria } from "@/components/Galeria";
import { tandaMasNueva, type Tanda } from "@/lib/colecciones";

const sinSuscripcion = () => () => {};
const DURACION = 520;

type Rect = { top: number; left: number; width: number; height: number };

/**
 * Las tandas como carpetas. Al tocar una disponible, la tapa de la carpeta se agranda
 * desde donde está hasta ocupar toda la pantalla y adentro aparece la rueda con todas sus
 * fotos. Al cerrar, vuelve a achicarse hasta la carpeta. Con el botón "atrás" del celular
 * también se cierra.
 */
export function Coleccion({ tandas }: { tandas: Tanda[] }) {
  const montado = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
  // Se puede llegar con una carpeta ya abierta: /colecciones?abrir=ultimo (la más nueva) o
  // ?abrir=tanda-1. En ese caso se abre directo, sin la animación desde la carpeta.
  // Con useSearchParams y no con window.location: al llegar navegando desde otra página
  // (por ejemplo "Ir a lo último" en la home) la dirección del navegador todavía no cambió
  // en el primer render, y la carpeta no se abría.
  const params = useSearchParams();
  const [inicial] = useState<Tanda | null>(() => {
    const pedida = params.get("abrir");
    if (!pedida) return null;
    const t = pedida === "ultimo" ? tandaMasNueva(tandas) : tandas.find((x) => x.slug === pedida);
    return t && t.estado === "disponible" && t.fotos.length > 0 ? t : null;
  });
  const [abierta, setAbierta] = useState<Tanda | null>(inicial);
  const [desde, setDesde] = useState<Rect | null>(null);
  const [fase, setFase] = useState<"cerrada" | "abriendo" | "abierta" | "cerrando">(
    inicial ? "abierta" : "cerrada",
  );
  const [directa, setDirecta] = useState(inicial !== null);
  const tapas = useRef<Record<string, HTMLButtonElement | null>>({});

  const abrir = (tanda: Tanda) => {
    const el = tapas.current[tanda.slug];
    if (!el) return;
    const r = el.getBoundingClientRect();
    setDesde({ top: r.top, left: r.left, width: r.width, height: r.height });
    setAbierta(tanda);
    setFase("abriendo");
    history.pushState({ tanda: tanda.slug }, "", `#${tanda.slug}`);
    requestAnimationFrame(() => requestAnimationFrame(() => setFase("abierta")));
  };

  const cerrar = useCallback(
    (desdeHistorial = false) => {
      setFase("cerrando");
      if (directa) {
        // Se llegó con la carpeta abierta: no hay a dónde "volver" dentro de la página.
        history.replaceState(null, "", "/colecciones");
        setDirecta(false);
      } else if (!desdeHistorial && location.hash) {
        history.back();
      }
      setTimeout(() => {
        setAbierta(null);
        setFase("cerrada");
      }, DURACION);
    },
    [directa],
  );

  useEffect(() => {
    if (!abierta) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onPop = () => cerrar(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, [abierta, cerrar]);

  const expandida = fase === "abierta";
  const caja =
    expandida || !desde
      ? { top: 0, left: 0, width: "100vw", height: "100dvh" }
      : { top: desde.top, left: desde.left, width: desde.width, height: desde.height };

  return (
    <>
      <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {tandas.map((tanda) => {
          const disponible = tanda.estado === "disponible" && tanda.fotos.length > 0;
          return (
            <li key={tanda.slug}>
              <button
                type="button"
                ref={(el) => {
                  tapas.current[tanda.slug] = el;
                }}
                onClick={() => disponible && abrir(tanda)}
                disabled={!disponible}
                aria-label={disponible ? `Abrir ${tanda.nombre}` : `${tanda.nombre}, próximamente`}
                className="carpeta group relative block aspect-[4/3] w-full text-left disabled:cursor-default"
              >
                {/* Pestaña de la carpeta */}
                <span
                  aria-hidden
                  className="absolute -top-3 left-0 h-4 w-2/5 bg-ink/90 [clip-path:polygon(0_0,85%_0,100%_100%,0_100%)]"
                />
                <span className="absolute inset-0 overflow-hidden bg-ink">
                  {tanda.portada ? (
                    <Image
                      src={tanda.portada}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                      className={`object-cover transition-transform duration-500 ease-out ${disponible ? "group-hover:scale-105" : "opacity-50 grayscale"}`}
                    />
                  ) : null}
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
                  />
                </span>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream">
                  <span>
                    <span className="text-section block leading-none uppercase">
                      {tanda.nombre}
                    </span>
                    <span className="text-label mt-2 block uppercase opacity-80">
                      {tanda.bajada}
                    </span>
                  </span>
                  <span className="w-8 shrink-0">
                    <CarpetaIcon className="w-full" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {montado && abierta
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={abierta.nombre}
              className="fixed z-[70] overflow-hidden bg-ink text-cream"
              style={{
                ...caja,
                transition: `top ${DURACION}ms, left ${DURACION}ms, width ${DURACION}ms, height ${DURACION}ms`,
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* La tapa de la carpeta, que se desvanece mientras se abre. */}
              {abierta.portada ? (
                <Image
                  src={abierta.portada}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover transition-opacity duration-500"
                  style={{ opacity: expandida ? 0 : 1 }}
                />
              ) : null}
              <div
                className="absolute inset-0 flex flex-col transition-opacity duration-500"
                style={{ opacity: expandida ? 1 : 0, transitionDelay: expandida ? "180ms" : "0ms" }}
              >
                <div className="flex shrink-0 items-center justify-between px-6 py-6 sm:px-12">
                  <div>
                    <p className="text-section leading-none uppercase">{abierta.nombre}</p>
                    <p className="text-label mt-2 uppercase opacity-70">{abierta.bajada}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cerrar()}
                    aria-label="Cerrar la colección"
                    className="flex h-11 w-11 items-center justify-center"
                  >
                    <CloseIcon className="w-7" />
                  </button>
                </div>
                <div className="min-h-0 flex-1">
                  {fase !== "abriendo" ? <Galeria fotos={abierta.fotos} /> : null}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
