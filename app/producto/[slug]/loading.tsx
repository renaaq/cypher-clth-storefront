import { PageFrame } from "@/components/PageFrame";

/** Tablero de espera de la ficha de una prenda, mientras llegan los datos. */
export default function CargandoPrenda() {
  return (
    <PageFrame>
      <main
        aria-busy="true"
        aria-label="Cargando la prenda"
        className="bg-hueso px-6 py-12 text-ink sm:px-14 sm:py-16"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div className="esperando aspect-[5/6] w-full bg-ink/[0.07]" />
          <div className="esperando space-y-4" style={{ animationDelay: "150ms" }}>
            <div className="h-10 w-4/5 bg-ink/[0.09]" />
            <div className="h-4 w-1/4 bg-ink/[0.07]" />
            <div className="mt-8 flex gap-3">
              <div className="h-11 w-14 bg-ink/[0.07]" />
              <div className="h-11 w-14 bg-ink/[0.07]" />
            </div>
            <div className="mt-8 h-14 w-full bg-ink/[0.09]" />
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
