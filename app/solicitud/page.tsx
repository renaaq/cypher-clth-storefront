import type { Metadata } from "next";

import { PageFrame } from "@/components/PageFrame";
import { SectionTitle } from "@/components/SectionTitle";
import { SolicitudForm } from "@/components/SolicitudForm";

export const metadata: Metadata = {
  title: "Solicitud de cambio o reclamo — CYPHER CLTH",
  description:
    "Pedí un cambio o contanos un problema con tu pedido de CYPHER CLTH. Analizamos cada caso y te respondemos por mail.",
};

/**
 * Solicitud de cambio o reclamo.
 *
 * Va con el marco del sitio —nav sólida y footer— y no con el del checkout: no es un paso
 * de una compra, es una página a la que se llega desde un mail o desde la ficha del
 * pedido, y desde acá sí tiene sentido poder seguir navegando.
 *
 * El formulario es un componente cliente porque valida al salir de cada campo; todo lo que
 * decide si la solicitud existe pasa en el servidor (`lib/actions/solicitudes.ts`).
 */
export default function SolicitudPage() {
  return (
    <PageFrame>
      <main className="min-h-[60dvh] bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20">
        <SectionTitle as="h1">Cambios y reclamos</SectionTitle>

        <div className="mt-10 max-w-[68ch] text-base leading-relaxed">
          <p>
            Contanos qué pasó con tu pedido y lo resolvemos. Analizamos cada caso y te respondemos
            por mail.
          </p>
          <p className="mt-4 opacity-60">
            Para abrir una solicitud necesitás el número de pedido y el mail con el que compraste.
            Los dos están en el comprobante que te llegó al confirmar la compra.
          </p>
        </div>

        <SolicitudForm />

        {/* Va en cuerpo y no en `label`: es una oración entera, y la etiqueta chica son
            11px con 0.2em de tracking, hecha para dos o tres palabras. Misma lección que
            la página de mantenimiento. */}
        <p className="mt-16 max-w-[68ch] text-base leading-relaxed opacity-60">
          Antes de pedir un cambio, mirá las condiciones en{" "}
          <a href="/cambios" className="border-b border-ink/50 hover:border-ink">
            Cambios y devoluciones
          </a>
          .
        </p>
      </main>
    </PageFrame>
  );
}
