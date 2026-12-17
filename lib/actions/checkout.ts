"use server";

import type { DatosDeEntrega, LineaPedida } from "@/lib/queries/orders";

export type ResultadoDePago =
  | { ok: true; url: string }
  | {
      ok: false;
      motivo:
        | "carrito-vacio"
        | "sin-stock"
        | "envio-invalido"
        | "sin-terminos"
        | "contacto-invalido"
        | "limite"
        | "demasiadas"
        | "mercadopago"
        | "demo";
      detalle?: string;
    };

/**
 * Server action del checkout.
 *
 * En la tienda real reserva el stock por quince minutos, crea la preferencia de Mercado
 * Pago y devuelve el link de pago; el pedido se crea recién en el webhook, con el pago ya
 * verificado contra la API de Mercado Pago. Precios, envío y total se calculan siempre en
 * el servidor: del navegador solo llegan ids y cantidades.
 *
 * Esa parte no se publica. En esta demo la acción valida lo que llega y corta antes de
 * cobrar.
 */
export async function iniciarPago(
  lineas: LineaPedida[],
  entrega: DatosDeEntrega,
  envioId: string,
  aceptoTerminos: boolean,
): Promise<ResultadoDePago> {
  // Los tipos no llegan al runtime: lo que entra por una server action viene de la red.
  if (!Array.isArray(lineas) || lineas.length === 0) return { ok: false, motivo: "carrito-vacio" };
  if (aceptoTerminos !== true) return { ok: false, motivo: "sin-terminos" };
  if (!entrega?.email?.includes("@") || !entrega.nombre?.trim() || !entrega.telefono?.trim()) {
    return { ok: false, motivo: "contacto-invalido" };
  }
  if (typeof envioId !== "string" || !envioId) return { ok: false, motivo: "envio-invalido" };

  return { ok: false, motivo: "demo" };
}
