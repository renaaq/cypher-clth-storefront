"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * La ilustración de "Quiénes somos", que entra empujando al scrollear.
 *
 * El gesto del mockup es una animación **atada al scroll** (`animation-timeline: view()`),
 * y donde el navegador la soporta se resuelve sola en CSS: este componente no hace nada.
 *
 * Existe por los navegadores que **no** la soportan, que hoy son Safari y Firefox: ahí la
 * ilustración se quedaría quieta y "entra al scrollear" dejaría de ser cierto justo en los
 * teléfonos desde los que más se entra. En esos casos agrega `ilu-js` y un observador la
 * revela una sola vez.
 *
 * La clase la pone el componente **al montar** y no viene en el HTML: así, sin JS, la
 * ilustración se ve entera en vez de quedar escondida esperando un script. Las tres ramas
 * —atada al scroll, revelada de una, y quieta con movimiento reducido— están en
 * `globals.css`.
 */
export function IlustracionQueEntra() {
  /** El contenedor **sin transformar**: es el que se observa. Ver abajo. */
  const marco = useRef<HTMLDivElement>(null);
  /** La capa que se mueve: es la que recibe las clases. */
  const capa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Si el navegador sabe atar la animación al scroll, el CSS ya lo hizo: no tocar nada.
    const observado = marco.current;
    const animada = capa.current;
    if (!observado || !animada) return;

    /*
     * La clase que esconde se agrega acá, tocando el DOM, y no con estado de React.
     *
     * Dos razones. Una: tiene que entrar **al montar y no en el HTML**, para que sin JS la
     * ilustración se vea entera en vez de quedar invisible esperando un script que no
     * llegó. Dos: un `setState` acá adentro es un re-render de más por una clase que React
     * no vuelve a tocar nunca, y es justo lo que marca `react-hooks/set-state-in-effect`.
     */
    animada.classList.add("ilu-js");

    // Sin IntersectionObserver —muy viejo— se revela de una y listo: mejor verla sin
    // animación que no verla.
    if (typeof IntersectionObserver === "undefined") {
      animada.classList.add("entro");
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          animada.classList.add("entro");
          // De una sola vez: esto es una entrada, no un efecto que va y viene.
          observador.disconnect();
        }
      },
      {
        /*
         * Umbral 0 y el recorte por `rootMargin`, y **no** un umbral de proporción.
         *
         * La capa animada arranca corrida un 38% hacia la izquierda, o sea con buena parte
         * afuera de la pantalla y del recorte de la sección. `intersectionRatio` mide el
         * área visible contra el área **total** del elemento, así que con ese corrimiento
         * el ratio se queda cerca del umbral y no lo cruza: medido, con `threshold: 0.25`
         * el observador no disparaba nunca y la ilustración no entraba jamás.
         *
         * Por eso se observa el marco, que no está transformado, con umbral 0 —cualquier
         * contacto cuenta— y la pantalla achicada un 15% por abajo, que es lo que hace que
         * la ilustración entre cuando ya se está llegando y no cuando apenas asoma.
         */
        threshold: 0,
        rootMargin: "0px 0px -15% 0px",
      },
    );

    observador.observe(observado);
    return () => observador.disconnect();
  }, []);

  return (
    /*
      `overflow-x: clip` y **no** `overflow: hidden`.

      Los dos recortan lo que se sale —y hace falta recortar, porque la ilustración arranca
      corrida un 38% hacia la izquierda y si no empuja un scroll horizontal en toda la
      página—, pero `hidden` además convierte a la caja en un *scroll container*, y
      `animation-timeline: view()` mide el avance contra el scroll container más cercano.
      Con `hidden` ese contenedor pasa a ser este div, donde la ilustración está siempre
      entera a la vista: la animación quedaba clavada en el 100% y no se movía nunca.
      Medido: el transform daba la matriz identidad tanto apenas asomando como ya entrada.
      `clip` recorta igual y no crea scroll container.
    */
    <div ref={marco} className="mt-14 overflow-x-clip">
      <div ref={capa} className="ilu">
        <Image
          src="/brand/membresia/ilustracion-cypher.png"
          alt="Cuatro personajes empujando las letras de CYPHER"
          width={1460}
          height={667}
          sizes="(min-width: 1100px) 1100px, 100vw"
          className="mx-auto h-auto w-full max-w-[1100px]"
        />
      </div>
    </div>
  );
}
