import Image from "next/image";

import { Flecha } from "@/components/Flecha";
import { Intro } from "@/components/Intro";
import { LastDrop } from "@/components/LastDrop";

/**
 * Dónde arranca la capa de fondo compartida, medido desde el borde de abajo del hero.
 *
 * Tiene que empezar **antes** de que la foto del hero se desvanezca (130px) para que
 * cuando la foto se va ya haya algo detrás. 260px deja el doble de margen.
 */
const FONDO_ARRANCA = 260;

/**
 * El degradado oscuro que cruza la junta: cuánto se mete en cada lado.
 *
 * Es simétrico a propósito. Con 420 para cada lado el centro del degradado —su punto más
 * oscuro— cae **exactamente** en el borde entre las dos secciones, que es justo donde no
 * tiene que haber ningún cambio de tono.
 */
const OSCURECIDO_A_CADA_LADO = 420;

/** Alto de la flecha de bajar, y lo que se deja entre ella y el borde del hero. */
const FLECHA = 64;
const FLECHA_DEL_BORDE = 40;

/**
 * El degradado, en un solo gradiente.
 *
 * Los dos tramos del medio están en el mismo valor (.62) para que el oscurecido se
 * **mantenga** alrededor de la junta en vez de hacer pico y bajar: un pico en el borde es
 * precisamente una línea, aunque sea una línea suave.
 */
const OSCURECIDO = `linear-gradient(to bottom,
  rgba(11,11,15,0) 0%,
  rgba(11,11,15,0.25) 25%,
  rgba(11,11,15,0.62) 46%,
  rgba(11,11,15,0.62) 54%,
  rgba(11,11,15,0.25) 75%,
  rgba(11,11,15,0) 100%)`;

/**
 * Portada: el hero y Last Drop, empalmados sin línea.
 *
 * Existe porque el empalme **no se puede hacer desde adentro de ninguna de las dos
 * secciones**. Tres cosas tienen que cruzar el borde, y una capa que vive dentro de una
 * sección se corta en el borde de esa sección:
 *
 * 1. **Una sola capa de fondo** con la foto vieja del hero desenfocada, que arranca antes
 *    de que termine el hero y sigue hasta el final de Last Drop. Last Drop no tiene fondo
 *    propio: lo que se ve detrás de las camperas es esta capa.
 * 2. **Un solo degradado oscuro** centrado en la junta. Antes había dos —el velo de abajo
 *    del hero y el apagón de arriba de Last Drop— y por más que coincidieran en tono, el
 *    borde entre sus dos cajas se veía.
 * 3. **La flecha de bajar**, que va después del degradado en el DOM para quedar por encima
 *    de él. Por eso no vive en `Intro`: ahí dentro el degradado le pasaría por arriba.
 *
 * El orden de pintado es el orden del DOM, todos en `z-10` menos el fondo: fondo, hero,
 * degradado (que oscurece la parte de abajo del hero), flecha, y Last Drop, cuyo contenido
 * queda arriba de todo. El `isolate` del contenedor es lo que hace que ese orden sea
 * relativo a él y no al `<body>`.
 */
export function Portada() {
  return (
    <div className="relative isolate bg-ink">
      {/*
        La capa de fondo compartida: la foto vieja del hero, bien desenfocada.

        Va escalada un 12% y corrida un 6%: el blur de 18px difumina también los bordes de
        la imagen, y sin ese margen de más se vería el canto de la foto contra el fondo.
      */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-0 overflow-hidden"
        style={{ top: `calc(var(--alto-hero) - ${FONDO_ARRANCA}px)` }}
      >
        <div className="absolute -top-[6%] -left-[6%] h-[112%] w-[112%]">
          <Image
            src="/brand/hero-frame.jpg"
            alt=""
            fill
            sizes="100vw"
            // Desenfocada 18px: la calidad alta no se ve y esta capa es puro fondo.
            quality={40}
            className="object-cover"
            style={{ filter: "blur(18px) saturate(1.06)" }}
          />
        </div>
        <div className="absolute inset-0 bg-[rgba(11,11,15,0.38)]" />
      </div>

      <Intro />

      {/*
        `pointer-events-none`: el degradado tapa el centro del hero, donde está el botón
        "Ir al shop". Sin esto se comería el clic.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 z-10"
        style={{
          top: `calc(var(--alto-hero) - ${OSCURECIDO_A_CADA_LADO}px)`,
          height: `${OSCURECIDO_A_CADA_LADO * 2}px`,
          backgroundImage: OSCURECIDO,
        }}
      />

      <div
        className="absolute inset-x-0 z-10 flex justify-center"
        style={{ top: `calc(var(--alto-hero) - ${FLECHA + FLECHA_DEL_BORDE}px)` }}
      >
        <a
          href="#last-drop"
          aria-label="Bajar al último drop"
          className="flex h-16 w-16 items-center justify-center text-cream"
        >
          <Flecha direccion="abajo" className="w-6" />
        </a>
      </div>

      <LastDrop />
    </div>
  );
}
