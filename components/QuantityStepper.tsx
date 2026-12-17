"use client";

import { MinusIcon, PlusIcon } from "@/components/icons";

type QuantityStepperProps = {
  cantidad: number;
  /** Tope: el stock real de esa variante. */
  maximo: number;
  onChange: (cantidad: number) => void;
  /** Para que el lector de pantalla sepa de qué prenda es este selector. */
  etiqueta: string;
};

// Tres casillas de 44x44 dentro de un solo borde al 50% (ver DESIGN.md).
const CASILLA = "flex h-11 w-11 items-center justify-center transition-opacity";

/**
 * Selector de cantidad del carrito.
 *
 * El − se apaga en 1 y el + al llegar al stock: en vez de dejar apretar y corregir
 * después, el tope se ve. El número se anuncia con `aria-live` para que quien no mira la
 * pantalla se entere del cambio sin tener que volver a buscarlo.
 */
export function QuantityStepper({ cantidad, maximo, onChange, etiqueta }: QuantityStepperProps) {
  const enElPiso = cantidad <= 1;
  const enElTecho = cantidad >= maximo;

  return (
    <div className="inline-flex items-center border border-current/50">
      <button
        type="button"
        onClick={() => onChange(cantidad - 1)}
        disabled={enElPiso}
        aria-label={`Quitar uno de ${etiqueta}`}
        className={`${CASILLA} ${enElPiso ? "cursor-not-allowed opacity-30" : "hover:opacity-70"}`}
      >
        <MinusIcon className="w-3" />
      </button>

      {/*
        Sin `aria-live` acá: el panel ya anuncia el total ("3 prendas") y tener dos
        regiones vivas hace que cada toque se lea dos veces. El número queda como valor
        visible y lo que se anuncia es el efecto, una sola vez.
      */}
      <span className="text-label flex h-11 w-11 items-center justify-center">{cantidad}</span>

      <button
        type="button"
        onClick={() => onChange(cantidad + 1)}
        disabled={enElTecho}
        aria-label={`Agregar uno de ${etiqueta}`}
        className={`${CASILLA} ${enElTecho ? "cursor-not-allowed opacity-30" : "hover:opacity-70"}`}
      >
        <PlusIcon className="w-3" />
      </button>
    </div>
  );
}
