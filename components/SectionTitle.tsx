import type { ReactNode } from "react";

type SectionTitleProps = {
  children: ReactNode;
  /** Etiqueta chica a la derecha, como "TODAS LAS PRENDAS" en design/03-shop.png. */
  aside?: ReactNode;
  /**
   * Nivel del encabezado. El título principal de cada página va en `h1`; el resto de las
   * secciones de esa misma página quedan en el `h2` de siempre.
   *
   * Es una prop y no algo que el componente adivine porque el nivel depende de dónde se
   * usa, no de cómo se ve: la barra al 86% y la tipografía son idénticas en los dos casos.
   */
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Título de sección con la barra de 4px debajo, al 86% del ancho del texto.
 *
 * El 86% es del texto, no del contenedor: por eso el bloque del título es inline-block
 * y la barra mide su porcentaje contra ese ancho. No es un subrayado (text-decoration
 * seguiría al texto y no se puede engrosar ni acortar así).
 *
 * Hereda el color, así que funciona en ink sobre hueso y en cream sobre ink.
 */
export function SectionTitle({
  children,
  aside,
  as: Encabezado = "h2",
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="inline-block">
        <Encabezado className="text-section uppercase">{children}</Encabezado>
        <div className="mt-3 h-1 w-[86%] bg-current" />
      </div>
      {aside ? <p className="text-label pb-1 uppercase opacity-70">{aside}</p> : null}
    </div>
  );
}
