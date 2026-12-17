"use client";

import Image from "next/image";
import { useState } from "react";

import { useCarrito } from "@/components/CartProvider";
import { ChevronDownIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";
import { costoDeEntrega, faltaParaEnvioGratis, type OpcionDeEnvio } from "@/lib/envios";
import type { LineaResuelta } from "@/lib/queries/cart";

type CheckoutSummaryProps = {
  lineas: LineaResuelta[];
  subtotal: number;
  envio: OpcionDeEnvio | undefined;
};

/** Lo que no está definido se muestra entre corchetes, nunca estimado. */
const A_DEFINIR = "$ [costo]";
const TOTAL_A_DEFINIR = "$ [TOTAL]";

function Totales({ subtotal, envio }: { subtotal: number; envio: OpcionDeEnvio | undefined }) {
  // Sale de `costoDeEntrega()` y no de `envio.costo`: es la misma función con la que el
  // servidor cobra, así que lo que se muestra acá es lo que se va a cobrar.
  const costo = costoDeEntrega(envio, subtotal);
  const falta = faltaParaEnvioGratis(subtotal);

  return (
    <dl className="text-label uppercase">
      <div className="flex items-center justify-between">
        <dt className="opacity-60">Subtotal</dt>
        <dd className="text-price">{formatPrice(subtotal)}</dd>
      </div>
      <div className="mt-2 flex items-center justify-between">
        {/* La etiqueta sigue a la forma de entrega elegida: en un retiro no hay envío que
            mostrar, y decir "Envío $ 0" invita a preguntarse si falta algo. */}
        <dt className="opacity-60">{envio?.tipo === "RETIRO" ? "Retiro" : "Envío"}</dt>
        <dd className={costo === null ? "opacity-60" : "text-price"}>
          {costo === null ? A_DEFINIR : costo === 0 ? "Gratis" : formatPrice(costo)}
        </dd>
      </div>
      {/* El aviso va pegado a la fila del envío, que es el número que cambiaría. Solo
          cuando falta algo y cuando hay un envío que cobrar: en un retiro no viene al
          caso, y con el envío ya gratis el aviso sobra. */}
      {falta > 0 && envio?.tipo !== "RETIRO" ? (
        <div className="text-label mt-2 uppercase opacity-60">
          Te faltan {formatPrice(falta)} para envío gratis
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between">
        <dt>Total</dt>
        {/* Sin costo de envío no hay total: sumar solo el subtotal sería decir un número
            que después cambia. */}
        <dd className="text-price">
          {costo === null ? TOTAL_A_DEFINIR : formatPrice(subtotal + costo)}
        </dd>
      </div>
    </dl>
  );
}

function Lineas({ lineas }: { lineas: LineaResuelta[] }) {
  return (
    <ul className="flex flex-col gap-6">
      {lineas.map((linea) => (
        <li key={linea.variantId} className="flex gap-4">
          <div className="relative aspect-[5/6] w-[72px] shrink-0">
            {linea.imagen ? (
              <Image
                src={linea.imagen.url}
                alt={linea.imagen.alt || linea.nombre}
                fill
                sizes="72px"
                className="object-contain"
              />
            ) : (
              <div className="h-full w-full bg-current/8" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-product uppercase">{linea.nombre}</p>
            <p className="text-label mt-1 uppercase opacity-60">
              Talle {linea.talle} · {linea.cantidad} {linea.cantidad === 1 ? "unidad" : "unidades"}
            </p>
            <p className="text-price mt-2">{formatPrice(linea.precioUnitario * linea.cantidad)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Resumen del pedido.
 *
 * En mobile va arriba y plegado, para que el formulario empiece sin hacer scroll; en
 * desktop va a la derecha, sticky, sin caja ni fondo propio (la Regla de los Dos Fondos:
 * no hay una tercera superficie).
 */
export function CheckoutSummary({ lineas, subtotal, envio }: CheckoutSummaryProps) {
  const [abierto, setAbierto] = useState(false);
  const { abrir } = useCarrito();
  const prendas = lineas.reduce((total, linea) => total + linea.cantidad, 0);

  /**
   * Abre el panel del carrito para cambiar cantidades sin salir del checkout.
   *
   * Se le pasa el botón que lo abrió: al cerrar, el foco vuelve ahí en vez de quedar
   * suelto al principio del documento.
   */
  function editar(evento: React.MouseEvent<HTMLButtonElement>) {
    abrir(evento.currentTarget);
  }

  const linkEditar =
    "text-label flex h-11 items-center border-b border-current/50 uppercase transition-colors hover:border-current";

  return (
    <>
      {/* Mobile: plegado. */}
      <section className="lg:hidden" aria-label="Resumen del pedido">
        <div className="border-y border-ink/15">
          <h2>
            <button
              type="button"
              onClick={() => setAbierto((estaba) => !estaba)}
              aria-expanded={abierto}
              aria-controls="resumen-mobile"
              className="text-label flex h-14 w-full items-center gap-3 uppercase"
            >
              <span>Resumen</span>
              <span className="opacity-60">
                {prendas} {prendas === 1 ? "prenda" : "prendas"}
              </span>
              <span className="text-price ml-auto">{formatPrice(subtotal)}</span>
              <ChevronDownIcon
                className={`w-5 shrink-0 transition-transform ${abierto ? "rotate-180" : ""}`}
              />
            </button>
          </h2>

          {abierto ? (
            <div id="resumen-mobile" className="pb-8">
              {/* En mobile "Editar" va acá y no en la fila plegada: al lado del total y
                  la flecha, a 320px de ancho no entra sin apretar los toques. */}
              <div className="mb-6 flex justify-end">
                <button type="button" onClick={editar} className={linkEditar}>
                  Editar
                </button>
              </div>
              <Lineas lineas={lineas} />
              <div className="mt-8 border-t border-ink/15 pt-6">
                <Totales subtotal={subtotal} envio={envio} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Desktop: a la derecha, acompañando el formulario. */}
      <aside className="hidden lg:sticky lg:top-10 lg:order-2 lg:block lg:w-[400px] lg:shrink-0">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-label uppercase opacity-60">Resumen</h2>
          <button type="button" onClick={editar} className={linkEditar}>
            Editar
          </button>
        </div>
        <div className="mt-8">
          <Lineas lineas={lineas} />
        </div>
        <div className="mt-8 border-t border-ink/15 pt-6">
          <Totales subtotal={subtotal} envio={envio} />
        </div>
      </aside>
    </>
  );
}
