"use client";

import { useId, useState } from "react";

import { PlusMinusIcon } from "@/components/icons";

type AccordionProps = {
  title: string;
  /** El primero de la ficha viene abierto; el resto, cerrado. */
  defaultOpen?: boolean;
  /**
   * Los acordeones de la ficha cuelgan directo del `h1` de la página, así que son `h2`.
   * Ponerlos en `h3` dejaba un salto de nivel que solo se ve si se ignoran los encabezados
   * escondidos, que es justo lo que hacen los lectores de pantalla.
   */
  headingLevel?: "h2" | "h3";
  children: React.ReactNode;
};

/**
 * Acordeón de la ficha de producto.
 *
 * La cabecera es un `<button>` de 56px con `aria-expanded`, no un div con onClick: así lo
 * alcanza el teclado y el lector de pantalla anuncia si está abierto o cerrado.
 *
 * El cuerpo se desmonta al cerrar en vez de esconderse con CSS, para que su contenido no
 * quede en el orden de tabulación de una sección que nadie ve.
 */
export function Accordion({
  title,
  defaultOpen = false,
  headingLevel: Encabezado = "h2",
  children,
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="border-t border-ink/15">
      <Encabezado>
        <button
          type="button"
          onClick={() => setOpen((estaba) => !estaba)}
          aria-expanded={open}
          aria-controls={id}
          className="text-product flex h-14 w-full items-center justify-between gap-4 text-left uppercase"
        >
          {title}
          <PlusMinusIcon open={open} className="w-4 shrink-0" />
        </button>
      </Encabezado>

      {open ? (
        <div id={id} className="max-w-[52ch] pb-6 text-base leading-relaxed opacity-60">
          {children}
        </div>
      ) : null}
    </div>
  );
}
