import { PageFrame } from "@/components/PageFrame";

/** Tablero de espera del checkout: formulario a la izquierda y resumen a la derecha. */
export default function CargandoCheckout() {
  return (
    <PageFrame>
      <main
        aria-busy="true"
        aria-label="Cargando"
        className="bg-hueso px-6 py-12 text-ink sm:px-14 sm:py-16"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="esperando space-y-5">
            <div className="h-10 w-48 bg-ink/10" />
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 w-full border border-ink/15" />
            ))}
          </div>
          <div className="esperando space-y-4" style={{ animationDelay: "150ms" }}>
            <div className="h-24 w-full bg-ink/[0.06]" />
            <div className="h-4 w-2/3 bg-ink/10" />
            <div className="h-14 w-full bg-ink/10" />
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
