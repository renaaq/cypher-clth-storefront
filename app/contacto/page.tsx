import type { Metadata } from "next";

import { PageFrame } from "@/components/PageFrame";
import { SectionTitle } from "@/components/SectionTitle";
import { DATOS_DE_CONTACTO as D } from "@/lib/datos-de-contacto";

export const metadata: Metadata = {
  title: "Contacto — CYPHER CLTH",
  description: "Escribinos por Instagram, WhatsApp o correo.",
};

type Fila = { etiqueta: string; valor: string; href: string; externo?: boolean };

function filas(): Fila[] {
  const lista: Fila[] = [];
  if (D.correoMarca) {
    lista.push({
      etiqueta: "Correo de Cypher",
      valor: D.correoMarca,
      href: `mailto:${D.correoMarca}`,
    });
  }
  lista.push(
    { etiqueta: "Instagram", valor: D.instagram, href: D.instagramUrl, externo: true },
    {
      etiqueta: `WhatsApp · ${D.nombreResponsable}`,
      valor: D.celular,
      href: `https://wa.me/${D.celularWhatsApp}`,
      externo: true,
    },
    {
      etiqueta: `Correo · ${D.nombreResponsable}`,
      valor: D.correoResponsable,
      href: `mailto:${D.correoResponsable}`,
    },
  );
  return lista;
}

export default function ContactoPage() {
  return (
    <PageFrame>
      <main className="min-h-[60dvh] bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20">
        <SectionTitle as="h1">Contacto</SectionTitle>

        <p className="mt-10 max-w-prose text-base leading-relaxed">
          ¿Dudas con un talle, un pedido o un envío? Escribinos por donde te quede más cómodo y te
          respondemos.
        </p>

        <ul className="mt-12 max-w-2xl border-b border-ink/15">
          {filas().map((f) => (
            <li key={f.etiqueta} className="border-t border-ink/15">
              <a
                href={f.href}
                {...(f.externo ? { target: "_blank", rel: "noopener" } : {})}
                className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4"
              >
                <span className="text-label uppercase opacity-70">{f.etiqueta}</span>
                <span className="text-product border-b border-ink/0 uppercase transition-colors group-hover:border-ink/80">
                  {f.valor}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </PageFrame>
  );
}
