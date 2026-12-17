import { opcionesDeEntrega, type OpcionDeEnvio } from "@/lib/envios";

/*
 * En producción la marca prende o apaga el retiro en persona desde el panel, sin deploy.
 * En la demo se ofrecen las dos formas de entrega para que se vea el checkout completo.
 */
export async function getOpcionesDeEntrega(): Promise<OpcionDeEnvio[]> {
  return opcionesDeEntrega({
    retiroHabilitado: true,
    retiroIndicaciones: "Coordinamos día y lugar por WhatsApp después de la compra.",
  });
}
