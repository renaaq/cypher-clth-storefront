/**
 * Flecha común, de línea fina: el mismo trazo que el resto de los íconos.
 *
 * Toma el color del texto que la rodea (`currentColor`) y el tamaño del `className`. Es
 * decorativa: el texto accesible lo pone el botón o link que la contiene.
 */
type Direccion = "derecha" | "izquierda" | "abajo" | "arriba";

const GIRO: Record<Direccion, string> = {
  derecha: "none",
  izquierda: "rotate(180deg)",
  abajo: "rotate(90deg)",
  arriba: "rotate(-90deg)",
};

export function Flecha({
  direccion = "derecha",
  className = "",
}: {
  direccion?: Direccion;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`shrink-0 ${className}`}
      style={{ transform: GIRO[direccion] }}
    >
      <path
        d="M4 12h15m0 0l-6-6m6 6l-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
