"use client";

import { useId } from "react";

import { ChevronDownIcon } from "@/components/icons";

type Comun = {
  label: string;
  /** Texto chico bajo el campo cuando no hay error. */
  ayuda?: string;
  error?: string;
  opcional?: boolean;
  className?: string;
};

/**
 * Caja de 52px con borde al 50%, radio 0 y texto de 16px.
 *
 * Los 16px no son estéticos: con menos, iOS hace zoom al enfocar y descoloca la página
 * entera. El borde va al 50% y no al 30% porque WCAG 1.4.11 pide 3:1 para lo que no es
 * texto (ver La Regla del Borde al 50% en DESIGN.md).
 */
const CAJA = "h-[52px] w-full border bg-transparent px-4 text-base text-ink";

function Etiqueta({ id, label, opcional }: { id: string; label: string; opcional?: boolean }) {
  return (
    <label htmlFor={id} className="text-label uppercase opacity-60">
      {label}
      {opcional ? <span className="lowercase"> (opcional)</span> : null}
    </label>
  );
}

function Pie({
  error,
  ayuda,
  errorId,
  ayudaId,
}: {
  error?: string;
  ayuda?: string;
  errorId: string;
  ayudaId: string;
}) {
  if (error) {
    // El error se comunica con borde pleno y texto, nunca con un color nuevo.
    return (
      <p id={errorId} className="text-label uppercase">
        — {error}
      </p>
    );
  }
  if (ayuda) {
    return (
      <p id={ayudaId} className="text-label uppercase opacity-60">
        {ayuda}
      </p>
    );
  }
  return null;
}

/**
 * Campo de texto del checkout.
 *
 * La etiqueta va siempre visible arriba: un placeholder que hace de etiqueta desaparece
 * justo cuando alguien lo necesita, al escribir. `aria-invalid` y `aria-describedby`
 * llevan el error al lector de pantalla.
 */
export function Field({
  label,
  ayuda,
  error,
  opcional,
  className = "",
  ...resto
}: Comun & Omit<React.InputHTMLAttributes<HTMLInputElement>, "className">) {
  const id = useId();
  const errorId = `${id}-error`;
  const ayudaId = `${id}-ayuda`;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <Etiqueta id={id} label={label} opcional={opcional} />
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : ayuda ? ayudaId : undefined}
        className={`${CAJA} ${error ? "border-ink" : "border-ink/50"} placeholder:text-ink/40`}
        {...resto}
      />
      <Pie error={error} ayuda={ayuda} errorId={errorId} ayudaId={ayudaId} />
    </div>
  );
}

/** Lo mismo, con un select. La flecha va dibujada aparte porque el nativo no se estila. */
export function SelectField({
  label,
  ayuda,
  error,
  opcional,
  className = "",
  children,
  ...resto
}: Comun & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className">) {
  const id = useId();
  const errorId = `${id}-error`;
  const ayudaId = `${id}-ayuda`;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <Etiqueta id={id} label={label} opcional={opcional} />
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : ayuda ? ayudaId : undefined}
          className={`${CAJA} ${error ? "border-ink" : "border-ink/50"} appearance-none pr-12`}
          {...resto}
        >
          {children}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 w-5 -translate-y-1/2" />
      </div>
      <Pie error={error} ayuda={ayuda} errorId={errorId} ayudaId={ayudaId} />
    </div>
  );
}
