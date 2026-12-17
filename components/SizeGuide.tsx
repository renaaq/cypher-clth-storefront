"use client";

import { useEffect, useRef, useState } from "react";

import { CloseIcon } from "@/components/icons";
import { SectionTitle } from "@/components/SectionTitle";
import { medidasPendientes, type MedidaDeTalle } from "@/lib/medidas";
import { useFocusTrap } from "@/lib/useFocusTrap";

type SizeGuideProps = {
  productName: string;
  medidas: MedidaDeTalle[];
};

const COLUMNAS = ["Talle", "Pecho", "Largo", "Manga"];

/**
 * Guía de talles: la misma capa a pantalla completa que el menú.
 *
 * Solo se monta cuando la prenda tiene medidas cargadas; de eso se encarga quien la usa.
 * Si las medidas todavía son las de `[—]`, la tabla lo dice en vez de simular que hay
 * datos: un número inventado hace que alguien compre un talle que no le va.
 */
export function SizeGuide({ productName, medidas }: SizeGuideProps) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const abrirRef = useRef<HTMLButtonElement>(null);
  const capaRef = useRef<HTMLDivElement>(null);

  useFocusTrap(open, capaRef);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        // El mismo camino que la X: cerrar sin devolver el foco lo deja suelto en el
        // body, y quien navega con teclado tiene que volver a recorrer la página entera.
        setOpen(false);
        abrirRef.current?.focus();
      }
    }

    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previo;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function cerrar() {
    setOpen(false);
    // El foco vuelve de donde salió, si no queda suelto al principio del documento.
    abrirRef.current?.focus();
  }

  return (
    <>
      <button
        type="button"
        ref={abrirRef}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="text-label flex h-11 items-center border-b border-current/50 uppercase transition-colors hover:border-current"
      >
        Guía de talles
      </button>

      <div
        ref={capaRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Guía de talles de ${productName}`}
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-[rgba(11,11,15,0.96)] px-6 py-6 text-cream sm:px-14"
      >
        <button
          type="button"
          ref={closeRef}
          onClick={cerrar}
          aria-label="Cerrar la guía de talles"
          className="absolute top-6 right-3 flex h-11 w-11 items-center justify-center sm:right-9"
        >
          <CloseIcon className="w-7" />
        </button>

        <div className="mx-auto mt-16 max-w-[560px] pb-16">
          <SectionTitle>Guía de talles</SectionTitle>

          <p className="text-label mt-8 uppercase opacity-60">
            {productName} · medidas en centímetros, prenda apoyada en plano
          </p>

          <table className="mt-8 w-full border-collapse text-left">
            <thead>
              <tr>
                {COLUMNAS.map((columna) => (
                  <th
                    key={columna}
                    scope="col"
                    className="text-label border-b border-cream/15 py-3 uppercase opacity-60"
                  >
                    {columna}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-price tabular-nums">
              {medidas.map((medida) => (
                <tr key={medida.talle}>
                  <th
                    scope="row"
                    className="text-label border-b border-cream/15 py-4 text-left uppercase"
                  >
                    {medida.talle}
                  </th>
                  <td className="border-b border-cream/15 py-4">{medida.pecho}</td>
                  <td className="border-b border-cream/15 py-4">{medida.largo}</td>
                  <td className="border-b border-cream/15 py-4">{medida.manga}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {medidasPendientes(medidas) ? (
            <p className="text-label mt-8 uppercase opacity-60">
              — Las medidas las está cargando la marca. Si tenés dudas con el talle, escribinos por
              Instagram antes de comprar.
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
