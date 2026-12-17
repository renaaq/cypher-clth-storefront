import { PageFrame } from "@/components/PageFrame";
import { EncabezadoShop } from "@/components/EncabezadoShop";

/**
 * Lo que se ve mientras el shop trae las prendas de la base: el cambio de página es
 * inmediato y el tablero de espera ocupa el lugar de la grilla.
 */
export default function CargandoShop() {
  return (
    <PageFrame nav="overlay">
      <EncabezadoShop />
      <main
        aria-busy="true"
        aria-label="Cargando las prendas"
        className="bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="esperando" style={{ animationDelay: `${i * 150}ms` }}>
              <div className="aspect-[5/6] w-full bg-ink/[0.07]" />
              <div className="mt-5 h-4 w-3/4 bg-ink/[0.09]" />
              <div className="mt-2 h-3 w-1/4 bg-ink/[0.07]" />
            </div>
          ))}
        </div>
      </main>
    </PageFrame>
  );
}
