"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { useCarrito } from "@/components/CartProvider";
import { CloseIcon } from "@/components/icons";
import { QuantityStepper } from "@/components/QuantityStepper";
import { SectionTitle } from "@/components/SectionTitle";
import { faltaParaEnvioGratis } from "@/lib/envios";
import { formatPrice } from "@/lib/format";
import { useFocusTrap } from "@/lib/useFocusTrap";
import type { LineaResuelta } from "@/lib/queries/cart";
import { MAXIMO_POR_TALLE } from "@/lib/reservas";

/** La miniatura no lleva la sombra de prenda: a este tamaño se ve como una mancha. */
const MINIATURA = "relative aspect-[5/6] w-[88px] shrink-0 sm:w-[104px]";

const BOTON_LLENO =
  "flex h-14 w-full items-center justify-center text-cta uppercase transition-opacity";

function Linea({ linea }: { linea: LineaResuelta }) {
  const { cambiarCantidad, quitar } = useCarrito();
  const etiqueta = `${linea.nombre} talle ${linea.talle}`;

  return (
    <li className={`flex gap-4 ${linea.agotada ? "opacity-40" : ""}`}>
      <div className={MINIATURA}>
        {linea.imagen ? (
          <Image
            src={linea.imagen.url}
            alt={linea.imagen.alt || linea.nombre}
            fill
            sizes="104px"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-current/8" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-product uppercase">{linea.nombre}</h3>
        <p
          className={`text-label mt-1 uppercase opacity-60 ${linea.agotada ? "line-through" : ""}`}
        >
          Talle {linea.talle}
        </p>

        {linea.agotada ? (
          <>
            <p className="text-price mt-2 line-through opacity-60">
              {linea.precioUnitario > 0 ? formatPrice(linea.precioUnitario) : "—"}
            </p>
            <p className="text-label mt-2 uppercase">Se agotó este talle</p>
            <p className="text-label mt-1 uppercase opacity-60">No se incluye en el total.</p>
            <button
              type="button"
              onClick={() => quitar(linea.variantId)}
              className="text-label mt-3 flex h-11 items-center border-b border-current/50 uppercase transition-colors hover:border-current"
            >
              Quitar del carrito
            </button>
          </>
        ) : (
          <>
            <p className="text-price mt-2">{formatPrice(linea.precioUnitario * linea.cantidad)}</p>

            {/* El stock real es bajo: decirlo es información, no presión de venta. */}
            {linea.ajustada ? (
              <p className="text-label mt-2 uppercase">Quedaban menos, ajustamos la cantidad</p>
            ) : linea.stock === 1 ? (
              <p className="text-label mt-2 uppercase">Última unidad en este talle</p>
            ) : linea.cantidad >= linea.stock ? (
              <p className="text-label mt-2 uppercase">No quedan más en este talle</p>
            ) : linea.cantidad >= MAXIMO_POR_TALLE ? (
              <p className="text-label mt-2 uppercase">Máximo {MAXIMO_POR_TALLE} por talle</p>
            ) : null}

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <QuantityStepper
                cantidad={linea.cantidad}
                maximo={Math.min(linea.stock, MAXIMO_POR_TALLE)}
                etiqueta={etiqueta}
                onChange={(cantidad) => cambiarCantidad(linea.variantId, cantidad)}
              />
              <button
                type="button"
                onClick={() => quitar(linea.variantId)}
                aria-label={`Quitar ${etiqueta} del carrito`}
                className="text-label flex h-11 items-center border-b border-current/50 uppercase transition-colors hover:border-current"
              >
                Quitar
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}

function Vacio({ onCerrar }: { onCerrar: () => void }) {
  return (
    // El 40% del alto es el mismo gesto que el menú a pantalla completa.
    <div className="flex flex-1 flex-col pt-[30%]">
      <h3 className="text-menu uppercase">Todavía no elegiste nada</h3>
      <p className="mt-6 max-w-[40ch] text-base leading-relaxed opacity-60">
        Los drops son chicos y lo que se agota no vuelve.
      </p>
      <div className="mt-10 flex flex-wrap gap-8">
        <Link
          href="/#last-drop"
          onClick={onCerrar}
          className="text-cta flex h-11 items-center border-b border-cream/80 uppercase transition-colors hover:border-cream"
        >
          Ver el last drop
        </Link>
        <Link
          href="/shop"
          onClick={onCerrar}
          className="text-cta flex h-11 items-center border-b border-cream/30 uppercase transition-colors hover:border-cream"
        >
          Ir al shop
        </Link>
      </div>
      <p className="text-label mt-auto uppercase opacity-60">Envíos a todo el país</p>
    </div>
  );
}

/**
 * Panel del carrito: la variante lateral de la capa a pantalla completa del menú.
 *
 * Sobre Tinta de Noche, porque es una capa y no una página (ver la Regla de los Dos
 * Fondos). Cierra con la X, con Escape y tocando el velo; el foco va a la X al abrir y
 * vuelve al botón que lo abrió al cerrar.
 *
 * El stock se revalida en cada apertura. Una línea que se agotó mientras estaba adentro
 * se sigue viendo, no entra en el total, y **no bloquea el pago de lo demás**.
 */
export function CartPanel() {
  const { abierto, cerrar, resueltas, revalidando } = useCarrito();
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  // Estando en el checkout, el panel es un paso al costado: los dos botones del pie
  // significan otra cosa que en el resto del sitio.
  const enElCheckout = usePathname() === "/checkout";
  const panelRef = useRef<HTMLDivElement>(null);

  // aria-modal solo es cierto si el Tab no se escapa a la página de atrás.
  useFocusTrap(abierto, panelRef);

  useEffect(() => {
    if (!abierto) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") cerrar();
    }

    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    cerrarRef.current?.focus();

    return () => {
      document.body.style.overflow = previo;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [abierto, cerrar]);

  const cobrables = resueltas.filter((linea) => !linea.agotada);
  const subtotal = cobrables.reduce(
    (total, linea) => total + linea.precioUnitario * linea.cantidad,
    0,
  );
  const prendas = cobrables.reduce((total, linea) => total + linea.cantidad, 0);
  const vacio = resueltas.length === 0;

  return (
    <div hidden={!abierto} className="fixed inset-0 z-50">
      {/* Velo sin blur, como dice el diseño. */}
      <button
        type="button"
        onClick={cerrar}
        tabIndex={-1}
        aria-hidden
        className="absolute inset-0 w-full cursor-default bg-[rgba(11,11,15,0.55)]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito"
        className="absolute inset-y-0 right-0 flex w-full flex-col bg-ink px-6 py-6 text-cream sm:w-[480px] sm:px-10"
      >
        <button
          type="button"
          ref={cerrarRef}
          onClick={cerrar}
          aria-label="Cerrar el carrito"
          className="absolute top-6 right-3 flex h-11 w-11 items-center justify-center sm:right-6"
        >
          <CloseIcon className="w-7" />
        </button>

        <div className="pr-12">
          {/* 32px fijos: acá el título no compite con el de la página de atrás. */}
          <SectionTitle className="[&_h2]:text-[32px]">Carrito</SectionTitle>
          <p className="text-label mt-3 uppercase opacity-60" aria-live="polite">
            {revalidando
              ? "Revisando el stock…"
              : vacio
                ? "Sin prendas"
                : `${prendas} ${prendas === 1 ? "prenda" : "prendas"}`}
          </p>
        </div>

        {vacio ? (
          <Vacio onCerrar={cerrar} />
        ) : (
          <>
            <ul className="mt-8 flex flex-1 flex-col gap-8 overflow-y-auto">
              {resueltas.map((linea) => (
                <Linea key={linea.variantId} linea={linea} />
              ))}
            </ul>

            <div className="mt-8 border-t border-cream/15 pt-6">
              <div className="text-label flex items-center justify-between uppercase">
                <span>Subtotal</span>
                <span className="text-price">{formatPrice(subtotal)}</span>
              </div>
              {/*
                El envío no se sabe acá —depende de la forma de entrega, que se elige en el
                checkout— pero sí se sabe si el subtotal ya alcanza para que salga gratis.
                Eso es lo único que se afirma: cuando alcanza, es gratis en cualquier caso;
                cuando no, se dice cuánto falta en vez de un costo que todavía no está
                decidido.
              */}
              {faltaParaEnvioGratis(subtotal) === 0 ? (
                <div className="text-label mt-2 flex items-center justify-between uppercase">
                  <span className="opacity-60">Envío</span>
                  <span>Gratis</span>
                </div>
              ) : (
                <>
                  <div className="text-label mt-2 flex items-center justify-between uppercase opacity-60">
                    <span>Envío</span>
                    <span>Se calcula en el siguiente paso</span>
                  </div>
                  <p className="text-label mt-2 uppercase">
                    Te faltan {formatPrice(faltaParaEnvioGratis(subtotal))} para envío gratis
                  </p>
                </>
              )}

              {/* En el checkout ya estamos donde lleva este botón: solo cierra. */}
              {enElCheckout ? (
                <button
                  type="button"
                  onClick={cerrar}
                  disabled={cobrables.length === 0}
                  className={`${BOTON_LLENO} mt-6 bg-cream text-ink hover:opacity-88 ${
                    cobrables.length === 0 ? "cursor-not-allowed opacity-40" : ""
                  }`}
                >
                  Volver al pago
                </button>
              ) : (
                <Link
                  href="/checkout"
                  onClick={cerrar}
                  aria-disabled={cobrables.length === 0}
                  className={`${BOTON_LLENO} mt-6 bg-cream text-ink hover:opacity-88 ${
                    cobrables.length === 0 ? "pointer-events-none opacity-40" : ""
                  }`}
                >
                  Ir a pagar
                </Link>
              )}

              <p className="text-label mt-4 uppercase opacity-60">
                El stock se confirma al pagar: hasta ese momento la prenda no queda reservada.
              </p>

              {/* Fuera del checkout, seguir comprando es quedarse donde estaba. Dentro,
                  el checkout no tiene prendas para mirar, así que lleva al shop. */}
              <button
                type="button"
                onClick={() => {
                  cerrar();
                  if (enElCheckout) router.push("/shop");
                }}
                className="text-cta mt-6 flex h-11 items-center border-b border-cream/80 uppercase transition-colors hover:border-cream"
              >
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
