/**
 * Cinta de envío: la barra que corre arriba del nav en todo el sitio.
 *
 * No es cliente: la animación es CSS pura (`.cinta-corre` en `globals.css`), así que esto
 * es marcado y nada más. Lo monta `PageFrame`, que es lo que hace que aparezca en todas
 * las páginas y que `/proximamente` quede afuera sola, porque no usa el marco.
 *
 * Cómo corre sin saltar: la tira se dibuja **dos veces** y el contenedor se desplaza
 * `-50%`. Al terminar el ciclo, la segunda copia quedó exactamente donde arrancó la
 * primera, así que volver al origen no se nota.
 */

const FRASE = "Envíos gratis a partir de $ 2.500 UYU";

/**
 * Cuántas veces se repite la frase en una tira.
 *
 * Una tira tiene que ser **más ancha que la pantalla más ancha**. Si no, cuando el
 * contenedor se corre `-50%` la segunda copia todavía no llegó al borde derecho y la cinta
 * se vacía ahí. A 11px con el tracking del sistema cada repetición mide ~354px, así que
 * ocho cubren ~2830px: alcanza para un monitor de 2560.
 *
 * Ojo al tocarlo: con la duración fija, más repeticiones es más rápido. Hoy son ~2830px en
 * 38s, unos 74px por segundo.
 */
const REPETICIONES = 8;

/**
 * El rombito separador.
 *
 * Es un `<span>` cuadrado rotado 45° y no un carácter como `◆`: Archivo no lo trae, así
 * que el navegador caería en otra fuente para dibujarlo y rompería la Regla de la Familia
 * Única justo en el elemento más repetido de la página.
 */
function Rombo() {
  return <span aria-hidden className="h-[5px] w-[5px] shrink-0 rotate-45 bg-cream" />;
}

/** Una tira: la frase repetida con su rombito entre medio. */
function Tira() {
  return (
    <>
      {Array.from({ length: REPETICIONES }, (_, i) => (
        <span key={i} className="flex shrink-0 items-center gap-6 pr-6">
          <span>{FRASE}</span>
          <Rombo />
        </span>
      ))}
    </>
  );
}

export function CintaDeEnvio() {
  return (
    <div
      className="cinta relative z-30 overflow-hidden bg-ink text-cream"
      style={{ height: "var(--alto-cinta)" }}
    >
      {/*
        La frase, una sola vez, para quien escucha la página. Todo lo de abajo va
        `aria-hidden`: leer ocho veces lo mismo no es información, es ruido.
      */}
      <p className="sr-only">{FRASE}</p>

      <div aria-hidden className="text-label flex h-full items-center uppercase">
        {/* `w-max` para que la fila mida lo que miden las dos tiras, y `shrink-0` para que
            el flex de arriba no se la achique al ancho de la pantalla: sin eso el -50% no
            cae en el borde entre copias y la cinta se vacía por la derecha. */}
        <div className="cinta-corre flex w-max shrink-0 items-center">
          <Tira />
          <Tira />
        </div>
      </div>
    </div>
  );
}
