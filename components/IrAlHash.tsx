"use client";

import { useEffect } from "react";

/**
 * Si se llegó con un #ancla (por ejemplo /#last-drop desde el menú), baja directo a esa
 * sección mientras se ve el tablero de espera, en vez de mostrar primero la portada.
 */
export function IrAlHash() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
  return null;
}
