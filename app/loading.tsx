import { IrAlHash } from "@/components/IrAlHash";
import { PageFrame } from "@/components/PageFrame";
import { SiteNav } from "@/components/SiteNav";

/**
 * Tablero de espera de la home, con la misma forma que la página: portada a pantalla
 * completa, Last Drop (con su id, así el link "Last Drop" baja directo hasta acá mientras
 * carga) y Quiénes somos. Cada bloque ocupa el lugar donde después aparece lo real.
 */
export default function CargandoInicio() {
  return (
    <PageFrame nav="overlay">
      <IrAlHash />
      <div aria-busy="true" aria-label="Cargando" className="bg-ink text-cream">
        <section className="relative h-[var(--alto-hero)] w-full overflow-hidden">
          <div className="esperando absolute inset-0 bg-cream/[0.04]" />
          <SiteNav variant="overlay" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-14 w-52 border border-cream/25" />
          </div>
        </section>

        <section id="last-drop" className="min-h-[100dvh] px-6 pt-16 pb-18 sm:px-14">
          <div className="esperando">
            <div className="h-12 w-64 bg-cream/10" />
            <div className="mt-3 h-1 w-56 bg-cream/15" />
          </div>
          <div className="mt-12 grid gap-10 min-[860px]:grid-cols-[220px_minmax(0,1fr)]">
            <div
              className="esperando hidden space-y-6 min-[860px]:block"
              style={{ animationDelay: "120ms" }}
            >
              <div className="h-40 w-12 bg-cream/10" />
              <div className="h-4 w-32 bg-cream/10" />
              <div className="h-4 w-20 bg-cream/10" />
              <div className="h-6 w-24 bg-cream/15" />
              <div className="h-14 w-full border border-cream/20" />
            </div>
            <div className="grid grid-cols-2 gap-8">
              {[0, 1].map((i) => (
                <div key={i} className="esperando" style={{ animationDelay: `${200 + i * 150}ms` }}>
                  <div className="aspect-[5/6] w-full bg-cream/[0.06]" />
                  <div className="mt-5 h-3 w-16 bg-cream/10" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="min-h-[80dvh] bg-hueso px-6 py-24 sm:px-14">
          <div className="esperando">
            <div className="h-12 w-72 bg-ink/10" />
            <div className="mt-3 h-1 w-60 bg-ink/15" />
            <div className="mt-14 aspect-[2.2/1] w-full max-w-[1100px] bg-ink/[0.06]" />
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
