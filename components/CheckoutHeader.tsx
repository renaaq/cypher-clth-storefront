"use client";

import Image from "next/image";
import Link from "next/link";

import { useRouter } from "next/navigation";

import { useCarrito } from "@/components/CartProvider";
import { Flecha } from "@/components/Flecha";

/**
 * Cabecera del checkout: una salida al sitio y el emblema.
 *
 * Sin menú ni Instagram a propósito: quien llegó hasta acá está pagando, y cada salida
 * que se le ofrece es una compra que puede no terminar. Pero **una** salida clara tiene
 * que haber. Antes decía "Volver al carrito" y abría el panel encima de la página, que no
 * es volver a ningún lado: quien quería seguir mirando prendas quedaba sin camino.
 *
 * Volver es literalmente volver: si esta pestaña ya estuvo en otra página del sitio, se
 * usa el historial y se cae en donde estaba; si entró directo por un link, no hay adónde
 * volver y se va al shop.
 */
export function CheckoutHeader() {
  const { hayHistorialInterno } = useCarrito();
  const router = useRouter();

  function volver() {
    if (hayHistorialInterno()) {
      router.back();
    } else {
      router.push("/shop");
    }
  }

  return (
    <header className="flex items-center justify-between bg-hueso px-6 py-6 text-ink sm:px-14">
      <button
        type="button"
        onClick={volver}
        className="text-cta flex h-11 items-center gap-3 uppercase"
      >
        <Flecha direccion="izquierda" className="w-5" />
        {/* En mobile el texto largo empuja al emblema fuera del centro. */}
        <span className="hidden sm:inline">Volver a la tienda</span>
        <span className="sm:hidden">Tienda</span>
      </button>

      <Link href="/" aria-label="CYPHER CLTH, ir al inicio" className="flex items-center">
        <Image
          src="/brand/logo-mark-navy.png"
          alt="CYPHER CLTH"
          width={420}
          height={473}
          sizes="86px"
          loading="eager"
          fetchPriority="low"
          className="h-24 w-auto"
        />
      </Link>

      {/* Contrapeso del botón de la izquierda, para que el emblema quede al centro. */}
      <div aria-hidden className="h-11 w-11 sm:w-[168px]" />
    </header>
  );
}
