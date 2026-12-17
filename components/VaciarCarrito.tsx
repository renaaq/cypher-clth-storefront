"use client";

import { useEffect } from "react";

import { useCarrito } from "@/components/CartProvider";

/**
 * Vacía el carrito al llegar a la página del pedido.
 *
 * Va acá y no en el checkout a propósito: el carrito se vacía **recién cuando el pedido
 * ya existe en la base**. Si la creación falla o la red se corta, quien estaba comprando
 * vuelve y encuentra su carrito intacto en vez de tener que armarlo de nuevo.
 *
 * No dibuja nada.
 */
export function VaciarCarrito() {
  const { vaciar, montado } = useCarrito();

  useEffect(() => {
    if (montado) vaciar();
  }, [montado, vaciar]);

  return null;
}
