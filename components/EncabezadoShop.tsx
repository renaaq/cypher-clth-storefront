import Image from "next/image";

import { SiteNav } from "@/components/SiteNav";
import type { AparienciaShop } from "@/lib/apariencia";

/**
 * Encabezado del shop: el nav se extiende hacia abajo hasta el título, con una foto de
 * fondo. El nav es el mismo de siempre (menú, Instagram, carrito), sin el logo del medio.
 *
 * Todo lo que se ve acá —las dos fotos, su punto fijo y los textos— se edita desde el
 * panel, en Configuración > Apariencia (ver `lib/apariencia.ts`):
 * - Celular (menos de 640px): `fotoCelu`, pensada parada, con un encabezado más alto.
 * - De 640px para arriba: `fotoCompu`, apaisada.
 * Cada una se recorta siempre alrededor de su `foco`, que queda a la vista en cualquier
 * ancho. Va con velo de tinta arriba y abajo para que se lean el nav y los textos.
 *
 * Sin `apariencia` (la pantalla de carga) se dibuja el mismo marco sin foto ni textos.
 */
export function EncabezadoShop({ apariencia }: { apariencia?: AparienciaShop }) {
  const { fotoCelu, fotoCompu } = apariencia ?? {};

  return (
    <header className="relative isolate overflow-hidden bg-ink text-cream">
      {/* Solo se descarga la que corresponde: la otra queda con display:none y `sizes` 0. */}
      {fotoCelu ? (
        <Image
          src={fotoCelu.url}
          alt=""
          aria-hidden
          fill
          priority
          sizes="(min-width: 640px) 0px, 100vw"
          quality={85}
          className="-z-20 object-cover sm:hidden"
          style={{ objectPosition: fotoCelu.foco }}
        />
      ) : null}
      {fotoCompu ? (
        <Image
          src={fotoCompu.url}
          alt=""
          aria-hidden
          fill
          priority
          sizes="(max-width: 639px) 0px, 100vw"
          quality={85}
          className="-z-20 hidden object-cover sm:block sm:scale-115 lg:scale-100"
          style={{ objectPosition: fotoCompu.foco, transformOrigin: fotoCompu.foco }}
        />
      ) : null}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(11,11,15,0.5) 0, rgba(11,11,15,0) 35%, rgba(11,11,15,0) 58%, rgba(11,11,15,0.6) 100%)",
        }}
      />

      <SiteNav variant="overlay" conLogo={false} />

      <div className="flex h-[480px] items-end px-6 pt-36 pb-10 sm:h-[clamp(360px,36vw,600px)] sm:px-14 sm:pb-14">
        {apariencia ? (
          <div className="flex w-full flex-wrap items-end justify-between gap-4">
            <div className="inline-block">
              <h1 className="text-section uppercase">{apariencia.titulo}</h1>
              <div className="mt-3 h-1 w-[86%] bg-current" />
            </div>
            {apariencia.textoChico || apariencia.codigo ? (
              <p className="text-right leading-none">
                {apariencia.textoChico ? (
                  <span className="text-label block uppercase opacity-90">
                    {apariencia.textoChico}
                  </span>
                ) : null}
                {apariencia.codigo ? (
                  <span className="mt-2 block text-[40px] font-extrabold tracking-[-0.01em] sm:text-[56px]">
                    {apariencia.codigo}
                  </span>
                ) : null}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
