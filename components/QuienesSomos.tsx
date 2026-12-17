import { IlustracionQueEntra } from "@/components/IlustracionQueEntra";
import { PalabrasDeLaMarca } from "@/components/PalabrasDeLaMarca";
import { SectionTitle } from "@/components/SectionTitle";

/**
 * Quiénes somos: el texto de la marca, la ilustración y las tres palabras.
 *
 * **Va sobre hueso** y es la única sección clara de la home. No es un detalle: arriba están
 * el hero y Last Drop, abajo el lookbook, y los tres son tinta. Esta sección es el respiro
 * del medio, y el cambio de fondo es lo que hace que se lea como "acá se habla" y no como
 * una sección más de vidriera.
 *
 * El texto es el aprobado por la marca y no se edita acá.
 *
 * Las dos partes con movimiento viven en componentes cliente propios, cada una con su
 * motivo: la ilustración porque necesita saber si el navegador ata animaciones al scroll,
 * y las palabras porque tienen estado.
 */
export function QuienesSomos() {
  return (
    // `overflow-x: clip` y no `overflow: hidden`, por lo mismo que en la ilustración:
    // `hidden` haría de esta sección un scroll container y dejaría clavada la animación
    // atada al scroll. Ver IlustracionQueEntra.tsx.
    <section
      id="quienes-somos"
      className="w-full overflow-x-clip bg-hueso px-6 pt-24 pb-28 text-ink sm:px-14"
    >
      <div className="mx-auto w-full max-w-[1328px]">
        <SectionTitle>Quiénes somos</SectionTitle>

        <IlustracionQueEntra />

        {/* El texto a todo lo ancho, y debajo, a la izquierda, las tres palabras. */}
        <div className="mt-18 flex flex-col gap-5 text-[18px] leading-[1.625]">
          <p className="text-[clamp(24px,1rem+1.6vw,34px)] leading-[1.2] font-extrabold">
            Cypher representa la superación, la creatividad y la ambición de construir algo propio,
            desde cualquier lugar o circunstancia.
          </p>
          <p>
            Nace de usar lo que te gusta para avanzar: el diseño, la calle, la música y la gente que
            te rodea. Cada prenda se diseña y se produce en tandas chicas, sin apuro y sin
            repetirse, para que lo que llevás puesto diga algo de vos.
          </p>
          <p>
            No hacemos ropa para pasar desapercibido. La hacemos para quien busca dejar su marca.
          </p>
        </div>

        <div className="mt-14">
          <PalabrasDeLaMarca />
        </div>
      </div>
    </section>
  );
}
