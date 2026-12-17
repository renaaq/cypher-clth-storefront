import Link from "next/link";

import { Flecha } from "@/components/Flecha";

import { ProductShot } from "@/components/ProductShot";
import { SectionTitle } from "@/components/SectionTitle";
import { muestraDeColor } from "@/lib/colores";
import { formatPrice } from "@/lib/format";
import { conDescuento, descuentoValido } from "@/lib/precio";
import { getLineaDelDrop, type LineaDelDrop } from "@/lib/queries/products";
import { estaAgotada } from "@/lib/stock";
import { ordenarTalles } from "@/lib/talles";

/**
 * El velo de abajo: lo único que esta sección pinta sobre su fondo.
 *
 * Cierra la sección hacia tinta casi plena antes del hueso de "Quiénes somos", así que el
 * corte de oscuro a claro cae entre dos tonos planos y no a mitad de una foto desenfocada.
 *
 * Los degradados que había antes —el apagón de arriba y el de abajo, que existían para
 * hacer legible el texto sobre el patrón de logos casi blancos— se fueron con el patrón.
 * El fondo nuevo es una foto desenfocada y oscurecida al 38%, uniforme: no tiene píxeles
 * claros contra los que el texto se pierda.
 */
const VELO_ABAJO = {
  backgroundImage: "linear-gradient(to top, rgba(11,11,15,0.85), transparent)",
} as const;

/**
 * Todo lo que en la sección ocupa alto sin ser la prenda: el padding (64 + 72), el título
 * con su barra (el alto del texto, que es fluido, más 12 de aire y 4 de barra), el aire
 * entre título y grilla (48), el nombre del color con su margen (20 + 15) y 8px de colchón
 * para que un redondeo no empuje un scroll de un pixel.
 */
const CROMO = "243px + var(--text-section)";

/**
 * Ancho de **cada** campera.
 *
 * Es el menor de dos cosas: 480px, que es más o menos lo que le toca a cada una en el
 * mockup a 1440px, y lo que deja el alto del viewport después de descontar el cromo. El
 * alto sale del aspecto 5/6. El piso de 180px es para que en un viewport absurdamente bajo
 * las prendas no desaparezcan.
 *
 * Sin esta cota la grilla se mide solo contra el ancho disponible y a 1440×800 las dos
 * camperas daban 575px de alto cada una: la sección pasaba de 860px y el nombre quedaba
 * abajo del fold.
 */
const ANCHO_PRENDA = `max(180px, min(480px, (100dvh - (${CROMO})) * 5 / 6))`;

/** El alto que ocupa cada campera, que es el que no puede pasarse el nombre en vertical. */
const ALTO_PRENDA = `calc((${ANCHO_PRENDA}) * 6 / 5)`;

/** Una etiqueta del bloque de información: "Colores", "Talles", "Precio". */
function Dato({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-label mb-2.5 uppercase opacity-70">{etiqueta}</p>
      {children}
    </div>
  );
}

/**
 * El bloque vertical de la izquierda: nombre, colores, talles y precio.
 *
 * Es uno solo para toda la línea y no uno por campera, que es la idea entera de la sección:
 * nombre, talles y precio son los mismos en rosa y en roja, y lo único que cambia es el
 * color. Repetirlos debajo de cada prenda diría que son dos productos distintos.
 */
function Ficha({ linea }: { linea: LineaDelDrop }) {
  // Un color por variante activa, sin repetir, en el orden en que vienen las prendas.
  const colores: string[] = [];
  for (const prenda of linea.prendas) {
    for (const variante of prenda.variants) {
      if (!colores.includes(variante.color)) colores.push(variante.color);
    }
  }

  // Los talles también son de la línea: un talle que existe en un color y no en el otro
  // igual se ofrece, porque la ficha de cada prenda es la que dice cuál hay de cuál.
  //
  // Van por la escala de la marca y no como vengan de la base: las variantes salen
  // ordenadas por SKU, y como el talle va adentro del SKU, eso da "M · S".
  const talles = ordenarTalles([
    ...new Set(linea.prendas.flatMap((prenda) => prenda.variants.map((v) => v.size))),
  ]);

  // El precio de la línea es el de sus prendas. Si por lo que sea no coinciden, se muestra
  // "desde" el más barato en vez de elegir uno y que el de la otra sorprenda en el carrito.
  const precios = linea.prendas.map((p) => conDescuento(p.basePrice, p.descuento));
  const maxDescuento = Math.max(...linea.prendas.map((p) => descuentoValido(p.descuento)));
  const minimo = Math.min(...precios);
  const hayVarios = precios.some((p) => p !== minimo);

  const primera = linea.prendas[0];

  return (
    <div className="flex items-end gap-7">
      {/*
        El nombre en vertical.

        `writing-mode: vertical-rl` más `rotate(180deg)` es el giro de siempre para que el
        texto se lea de abajo hacia arriba; el giro además invierte el orden de las líneas,
        así que cuando el nombre no entra en una sola, la primera queda a la izquierda.

        El `max-height` no es decorativo: sin él "Campera Cropeada Cypher" a 54px mide unos
        760px de alto y es el elemento más alto de la sección, con lo cual empuja todo lo
        demás abajo del fold. Atado al alto de la prenda, el nombre parte en dos columnas y
        la sección entra.
      */}
      <h2
        className="text-section hidden uppercase min-[860px]:block"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
          maxHeight: ALTO_PRENDA,
        }}
      >
        {linea.nombre}
      </h2>

      <div className="flex min-w-[200px] flex-col gap-7 pb-1.5">
        {/* En mobile el nombre deja de ser vertical y pasa a encabezar el bloque. */}
        <h2 className="text-section uppercase min-[860px]:hidden">{linea.nombre}</h2>

        {colores.length > 0 ? (
          <Dato etiqueta={colores.length === 1 ? "Color" : "Colores"}>
            <div className="flex items-center gap-2.5">
              {colores.map((color) => {
                const hex = muestraDeColor(color);
                // Un color que no está declarado en lib/colores.ts no se dibuja: se lee su
                // nombre, que es la lista de al lado. Mejor eso que un cuadradito de un
                // color inventado.
                return hex ? (
                  <span
                    key={color}
                    aria-hidden
                    className="h-7 w-7 shrink-0 border border-cream/50"
                    style={{ backgroundColor: hex }}
                  />
                ) : null;
              })}
              <span className="text-price ml-1 uppercase">{colores.join(" · ")}</span>
            </div>
          </Dato>
        ) : null}

        {talles.length > 0 ? (
          <Dato etiqueta="Talles">
            <p className="text-price uppercase">{talles.join(" · ")}</p>
          </Dato>
        ) : null}

        <Dato etiqueta="Precio">
          <p
            className={`text-[22px] leading-none font-extrabold tracking-[0.04em] ${
              maxDescuento > 0 ? "text-rojo" : ""
            }`}
          >
            {hayVarios ? `Desde ${formatPrice(minimo)}` : formatPrice(minimo)}
          </p>
          {maxDescuento > 0 ? (
            <p className="text-label mt-2 text-rojo uppercase">Hasta −{maxDescuento}%</p>
          ) : null}
        </Dato>

        {primera ? (
          <Link
            href={`/producto/${primera.slug}`}
            className="text-cta flex h-14 items-center justify-center self-start border border-cream px-7 uppercase transition-colors hover:bg-cream hover:text-ink"
          >
            {/* Con un solo color no hay nada que elegir: el botón dice lo que hace. */}
            {colores.length > 1 ? "Elegí tu color" : "Ver la prenda"}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Last Drop: las prendas del último drop, sobre el fondo que comparte con el hero.
 *
 * **No tiene fondo propio.** Ni color ni patrón: lo que se ve detrás es la capa de foto
 * desenfocada que pone `Portada`, que arranca dentro del hero y sigue hasta acá. Eso es lo
 * que hace que entre las dos secciones no haya ninguna junta. Un `bg-ink` acá taparía esa
 * capa, y el patrón de logos —que era la firma de esta sección hasta la tanda 3— cortaría
 * el empalme en seco justo en el borde.
 *
 * Qué se muestra lo decide `getLineaDelDrop()`: desde la tanda 3 el drop es una **línea**
 * y se ven todos sus colores juntos, con un solo bloque de información al costado. Esa
 * función también resuelve los casos de ninguna línea marcada y de catálogo vacío.
 */
export async function LastDrop() {
  const linea = await getLineaDelDrop();

  return (
    <section
      id="last-drop"
      className="relative z-10 isolate flex min-h-[100dvh] w-full flex-col overflow-hidden px-6 pt-16 pb-18 text-cream sm:px-14"
    >
      {/*
        El `isolate` no es decorativo: sin él este velo no se ve.
        `position: relative` con `z-index: auto` **no** crea contexto de apilamiento, así
        que un hijo con z negativo se va al contexto del `<body>` y queda detrás de todo,
        incluida la capa de fondo compartida. `isolation: isolate` convierte a la sección en
        contexto de apilamiento y ahí sí el orden es: fondo compartido (que está afuera),
        hijos con z negativo, contenido.
      */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[320px]" style={VELO_ABAJO} />

      <div className="mx-auto w-full max-w-[1328px]">
        <SectionTitle as="h1">Last Drop</SectionTitle>

        {linea && linea.prendas.length > 0 ? (
          /*
            Dos columnas desde 860px: la ficha mide lo que mide (`auto`) y las prendas se
            quedan con el resto. `items-end` alinea los dos bloques por abajo, que es lo que
            hace que el nombre vertical termine donde terminan las camperas.
          */
          <div className="mt-12 min-[860px]:grid min-[860px]:grid-cols-[auto_minmax(0,1fr)] min-[860px]:items-end min-[860px]:gap-14">
            <Ficha linea={linea} />

            <div
              className="mt-8 grid grid-cols-2 gap-8 min-[860px]:mt-0"
              style={{ maxWidth: `calc((${ANCHO_PRENDA}) * 2 + 2rem)` }}
            >
              {linea.prendas.map((prenda) => {
                // El color que nombra a esta prenda es el de su primera variante activa:
                // una prenda de la línea es un color, por definición.
                const color = prenda.variants[0]?.color ?? prenda.name;
                const agotada = estaAgotada(prenda.variants);
                return (
                  // Toda la prenda y su color son el link. El `group` va en el Link, si no
                  // el cross-fade del hover no se dispara.
                  <Link
                    key={prenda.id}
                    href={`/producto/${prenda.slug}`}
                    aria-label={`${prenda.name}, ${color}${agotada ? ", agotada" : ""}`}
                    className="group block transition-transform duration-350 ease-out hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <ProductShot
                      product={prenda}
                      // Cota superior, no el ancho exacto: el alto del viewport puede dejar
                      // la prenda más angosta. El cálculo con `dvh` no va acá porque `sizes`
                      // lo lee el navegador y Next elige el srcset leyendo los `vw`: una
                      // unidad que no sabe leer le sale mal.
                      sizes="(min-width: 860px) 480px, 45vw"
                      agotada={agotada}
                      className="aspect-[5/6] w-full"
                    />
                    <p className={`text-product mt-5 uppercase ${agotada ? "opacity-60" : ""}`}>
                      {color}
                    </p>
                    {agotada ? (
                      <p className="text-label mt-1.5 text-rojo uppercase">Agotada</p>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-label mt-12 uppercase opacity-60">Todavía no hay prendas cargadas.</p>
        )}

        {/* Abre la carpeta del drop en Colecciones, ya abierta. */}
        <div className="mt-10 flex justify-end">
          <Link
            href="/colecciones?abrir=ultimo"
            className="text-cta flex h-12 items-center gap-4 uppercase transition-opacity hover:opacity-80"
          >
            Ver fotos
            <Flecha direccion="derecha" className="w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
