import type { Metadata } from "next";

import { getOpcionesDeEntrega } from "@/lib/queries/configuracion";

import { CheckoutClient } from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Finalizar compra — CYPHER CLTH",
  description: "Finalizá tu compra en CYPHER CLTH. Envíos a todo el país.",
  // Una página de pago no tiene nada que hacer en un buscador.
  robots: { index: false, follow: false },
};

/**
 * `/checkout`.
 *
 * Todo el contenido vive en el componente cliente: el carrito está en el navegador, así
 * que el servidor no puede saber qué hay adentro ni si corresponde mostrar el formulario.
 *
 * El `?pago=rechazado` con el que vuelve Mercado Pago se lee acá y baja como prop. Leerlo
 * con `useSearchParams()` adentro del cliente obliga a envolver la página en un Suspense,
 * y una página que igual se renderiza entera en el navegador no gana nada con eso.
 */
export default async function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  const { pago } = await searchParams;

  /*
   * Las formas de entrega se resuelven acá, en el servidor.
   *
   * El retiro en persona se prende desde el panel, así que la lista no puede estar escrita
   * en el cliente. Y que vengan de acá no alcanza como seguridad: `crearReserva()` las
   * vuelve a buscar contra la base antes de cobrar.
   */
  const opciones = await getOpcionesDeEntrega();

  return <CheckoutClient opciones={opciones} pagoRechazado={pago === "rechazado"} />;
}
