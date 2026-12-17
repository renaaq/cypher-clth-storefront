import type { ReactNode } from "react";

import { SectionTitle } from "@/components/SectionTitle";
import { LEGALES_ACTUALIZADO } from "@/lib/legales";

type LegalPageProps = {
  title: string;
  children: ReactNode;
};

/**
 * Layout común de las cuatro páginas legales.
 *
 * El cuerpo va limitado a 68 caracteres de ancho (`max-w-[68ch]`): en un texto largo, una
 * línea más larga que eso hace que el ojo pierda el renglón al volver. No uso `max-w-prose`
 * porque son 65ch fijos en rem y acá el límite tiene que seguir al tamaño real del texto.
 *
 * La fecha de actualización la pone el marco y no cada página: así las cuatro dicen lo
 * mismo, que es lo que se espera de un texto legal.
 *
 * Los subtítulos van en `label` y no en negrita dentro del párrafo: la negrita corrida no
 * da estructura a un lector de pantalla, y estos textos se recorren buscando una sección.
 */
export function LegalPage({ title, children }: LegalPageProps) {
  return (
    <main className="min-h-[60dvh] bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20">
      <SectionTitle as="h1">{title}</SectionTitle>

      <p className="text-label mt-8 uppercase opacity-60">
        Última actualización: {LEGALES_ACTUALIZADO}
      </p>

      <div className="legal mt-12 max-w-[68ch] text-base leading-relaxed">{children}</div>
    </main>
  );
}
