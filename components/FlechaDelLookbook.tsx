"use client";

import { Flecha } from "@/components/Flecha";
import { EVENTO_MOVER } from "@/components/LookbookCarrusel";

/** Flecha al costado del lookbook: pasa la foto del carrusel. */
export function FlechaDelLookbook({ direccion }: { direccion: "izquierda" | "derecha" }) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent(EVENTO_MOVER, { detail: direccion === "derecha" ? 1 : -1 }),
        )
      }
      aria-label={direccion === "derecha" ? "Foto siguiente" : "Foto anterior"}
      className="flex h-16 w-24 items-center justify-center transition-transform hover:scale-110"
    >
      <Flecha direccion={direccion} className="w-9" />
    </button>
  );
}
