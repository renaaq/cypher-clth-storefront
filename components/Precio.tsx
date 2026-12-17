import { formatPrice } from "@/lib/format";
import { conDescuento, descuentoValido } from "@/lib/precio";

/**
 * El precio de una prenda. Con descuento muestra el final y el porcentaje en rojo, y el de
 * lista tachado; sin descuento, solo el precio.
 */
export function Precio({
  centesimos,
  descuento,
  className = "",
  tachadoEntero = false,
}: {
  centesimos: number;
  descuento: number | null | undefined;
  className?: string;
  /** Para "agotada": todo el precio tachado, como antes. */
  tachadoEntero?: boolean;
}) {
  const d = descuentoValido(descuento);
  const final = conDescuento(centesimos, d);

  if (d === 0) {
    return (
      <p className={`text-price ${tachadoEntero ? "line-through" : ""} ${className}`}>
        {formatPrice(centesimos)}
      </p>
    );
  }

  return (
    <p className={`text-price flex flex-wrap items-baseline gap-x-3 ${className}`}>
      <span className={tachadoEntero ? "line-through" : "text-rojo"}>{formatPrice(final)}</span>
      <span className="line-through opacity-60">
        <span className="sr-only">Antes </span>
        {formatPrice(centesimos)}
      </span>
      <span className="text-label text-rojo uppercase">−{d}%</span>
    </p>
  );
}
