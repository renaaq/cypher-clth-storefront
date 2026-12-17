"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLES = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Encierra el foco dentro de una capa modal mientras está abierta.
 *
 * `aria-modal="true"` le promete al lector de pantalla que lo de atrás no existe. Si el
 * Tab igual se escapa a la página de abajo —que además está con el scroll bloqueado— esa
 * promesa es falsa: quien navega con teclado termina en controles que no ve y a los que
 * no puede llegar con la vista.
 *
 * La lista de focusables se recalcula en cada Tab a propósito: dentro del carrito los
 * botones aparecen y desaparecen (el − se apaga en 1, el + al llegar al stock), así que
 * una lista cacheada al abrir quedaría vieja al primer cambio de cantidad.
 */
export function useFocusTrap(activo: boolean, contenedor: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!activo) return;

    function onKeyDown(evento: KeyboardEvent) {
      if (evento.key !== "Tab") return;

      const caja = contenedor.current;
      if (!caja) return;

      const focusables = [...caja.querySelectorAll<HTMLElement>(FOCUSABLES)].filter(
        (el) => el.offsetParent !== null || getComputedStyle(el).position === "fixed",
      );
      if (focusables.length === 0) return;

      const primero = focusables[0]!;
      const ultimo = focusables[focusables.length - 1]!;
      const actual = document.activeElement;

      // Shift+Tab desde el primero va al último, y Tab desde el último vuelve al primero.
      // Si el foco se fue afuera por cualquier motivo, se lo trae de vuelta.
      if (!caja.contains(actual)) {
        evento.preventDefault();
        primero.focus();
      } else if (evento.shiftKey && actual === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && actual === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activo, contenedor]);
}
