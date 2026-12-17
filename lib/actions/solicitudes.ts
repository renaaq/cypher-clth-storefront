"use server";

import { LARGO_MAXIMO_DEL_MENSAJE, MOTIVOS } from "@/lib/solicitudes";
import type { DatosDeSolicitud, ResultadoDeSolicitud } from "@/lib/queries/solicitudes";

/**
 * El envío del formulario de /solicitud (cambios y reclamos).
 *
 * Versión de demostración: valida igual que la real pero no guarda nada ni manda mails.
 * En producción guarda la solicitud, frena por IP y avisa por mail **después** de responder
 * (con `after()`), para que el tiempo de respuesta no delate si el pedido existe.
 */
export async function enviarSolicitud(datos: DatosDeSolicitud): Promise<ResultadoDeSolicitud> {
  const numero = String(datos?.numero ?? "").trim();
  const email = String(datos?.email ?? "").trim();
  const mensaje = String(datos?.mensaje ?? "").trim();
  const motivoValido = MOTIVOS.some((m) => m.valor === datos?.motivo);

  if (!numero || !email.includes("@") || !mensaje || !motivoValido) {
    return { ok: false, motivo: "datos-incompletos" };
  }
  if (mensaje.length > LARGO_MAXIMO_DEL_MENSAJE) {
    return { ok: false, motivo: "datos-incompletos" };
  }
  return { ok: true };
}
