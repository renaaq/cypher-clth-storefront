import type { Metadata } from "next";
import { Suspense } from "react";

import { Coleccion } from "@/components/Coleccion";
import { PageFrame } from "@/components/PageFrame";
import { SectionTitle } from "@/components/SectionTitle";
import { getTandas } from "@/lib/queries/colecciones";

export const metadata: Metadata = {
  title: "Colecciones — CYPHER CLTH",
  description: "Todas las tandas de CYPHER CLTH.",
};

// Las tandas se editan desde el panel: se leen de la base en cada visita.
export const dynamic = "force-dynamic";

export default async function ColeccionesPage() {
  const tandas = await getTandas();

  return (
    <PageFrame>
      <main className="bg-hueso px-6 pt-16 pb-24 text-ink sm:px-14 sm:pt-20">
        <SectionTitle as="h1" aside="Todas las tandas">
          Colecciones
        </SectionTitle>
        <div className="mt-16">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                <div className="esperando aspect-[4/3] bg-ink/10" />
                <div className="esperando aspect-[4/3] bg-ink/10" />
              </div>
            }
          >
            <Coleccion tandas={tandas} />
          </Suspense>
        </div>
      </main>
    </PageFrame>
  );
}
