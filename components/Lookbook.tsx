import { FlechaDelLookbook } from "@/components/FlechaDelLookbook";
import { FotoConEnlace } from "@/components/FotoConEnlace";
import { CarpetaIcon, TocadiscosIcon } from "@/components/icons";

import { LookbookCarrusel, type FotoDeCampana } from "@/components/LookbookCarrusel";
import { SectionTitle } from "@/components/SectionTitle";
import { INSTAGRAM_URL } from "@/components/SiteNav";

/**
 * Las fotos del carrusel, en orden.
 *
 * `hero-cruce.jpg` es la misma foto del hero, y está puesta a propósito: la campaña es una
 * sola y la portada sale de ahí. Las otras seis viven en `lookbook/campana/`, que es por
 * qué cada entrada trae la ruta entera en vez de solo el nombre.
 *
 * Todavía no están editadas: Rena las va a reemplazar con el mismo nombre de archivo, así
 * que acá se nombran y nada más. No hay medidas escritas en ningún lado que haya que
 * actualizar cuando cambien.
 */
const CAMPANA = "/brand/lookbook/campana";

export const DEL_CARRUSEL: FotoDeCampana[] = [
  {
    src: `${CAMPANA}/campana-01-grafiti.jpg`,
    alt: "Campera roja y rosa contra un muro con grafiti, de noche",
  },
  {
    src: `${CAMPANA}/campana-02-skatepark-roja.jpg`,
    alt: "Campera roja, sentado junto a una rampa del skatepark",
  },
  // La misma foto del hero: la campaña es una sola y la portada sale de ahí.
  { src: "/brand/hero-cruce-hd.jpg", alt: "Campera rosa y roja, cruzando la calle" },
  {
    src: `${CAMPANA}/campana-03-pared.jpg`,
    alt: "Campera roja y rosa contra una pared, en la calle",
  },
  {
    src: `${CAMPANA}/campana-04-acostados.jpg`,
    alt: "Campera rosa y roja, acostados en el skatepark",
  },
  { src: `${CAMPANA}/campana-05-detalle.jpg`, alt: "Detalle de la campera roja y la rosa, al sol" },
  {
    src: `${CAMPANA}/campana-06-skatepark-pareja.jpg`,
    alt: "Campera roja y rosa, sentados en el skatepark",
  },
];

/** Las dos de la derecha, que no se mueven. */
export const FIJAS = [
  {
    src: `${CAMPANA}/chica-cartel.jpg`,
    alt: "Campera roja y rosa junto a un cartel de no estacionar",
  },
  {
    src: `${CAMPANA}/chica-escalera.jpg`,
    alt: "Campera roja y rosa en la escalera, con la bandera de Uruguay",
  },
];

/**
 * Lookbook: las fotos de campaña, después de "Quiénes somos".
 *
 * Fondo ink, con una regla de 1px al 15% arriba —el valor que DESIGN.md reserva para las
 * divisorias— que la separa del hueso de la sección anterior.
 *
 * **Ya no consulta la base.** Hasta la tanda 3 cada foto declaraba a qué prenda apuntaba y
 * la sección traía nombre y precio para el pie. Desde el mockup aprobado las fotos van sin
 * link y sin pie: son fotos de campaña donde aparecen los dos colores a la vez, así que no
 * hay una prenda a la que apuntar, y un pie con precio convertiría la campaña en vidriera.
 * Por eso esto dejó de ser un Server Component asíncrono y pasó a ser marcado.
 */
export function Lookbook() {
  return (
    <section className="relative w-full overflow-x-clip border-t border-cream/15 bg-ink px-6 pt-16 pb-20 text-cream sm:px-14">
      <div className="mx-auto w-full max-w-[1328px]">
        <SectionTitle
          aside={
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="block py-3">
              @cypher.clth_
            </a>
          }
        >
          Lookbook
        </SectionTitle>

        {/*
          Desktop: el carrusel a la izquierda ocupando las dos filas, y las dos fijas
          apiladas a la derecha. Las dos columnas terminan juntas porque las filas se
          reparten el alto del carrusel.

          Mobile: una sola columna, las tres en 4/5 y una debajo de la otra. No es carril
          con scroll-snap como antes: el carrusel ya se desliza con el dedo, y dos gestos
          horizontales encimados —uno que pasa la foto y otro que corre el carril— se pelean.
        */}
        <div className="mt-12 grid gap-6 min-[860px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] min-[860px]:grid-rows-2">
          <LookbookCarrusel fotos={DEL_CARRUSEL} />

          <FotoConEnlace
            src={FIJAS[0].src}
            alt={FIJAS[0].alt}
            href="/colecciones?abrir=ultimo"
            rotulo="Ir a lo último"
            icono={<CarpetaIcon className="w-full" />}
            className="aspect-[4/5] min-[860px]:aspect-auto min-[860px]:min-h-0"
          />
          <FotoConEnlace
            src={FIJAS[1].src}
            alt={FIJAS[1].alt}
            href="/colecciones"
            rotulo="Ir a colecciones"
            icono={<TocadiscosIcon className="w-full" />}
            className="aspect-[4/5] min-[860px]:aspect-auto min-[860px]:min-h-0"
          />
        </div>

        {/* Flechas de CYPHER: debajo del lookbook, o a los costados si la pantalla da lugar. */}
        <div className="mt-8 flex items-center justify-center gap-10 min-[1560px]:hidden">
          <FlechaDelLookbook direccion="izquierda" />
          <FlechaDelLookbook direccion="derecha" />
        </div>
      </div>
      <div className="absolute top-1/2 left-4 hidden -translate-y-1/2 min-[1560px]:block">
        <FlechaDelLookbook direccion="izquierda" />
      </div>
      <div className="absolute top-1/2 right-4 hidden -translate-y-1/2 min-[1560px]:block">
        <FlechaDelLookbook direccion="derecha" />
      </div>
    </section>
  );
}
