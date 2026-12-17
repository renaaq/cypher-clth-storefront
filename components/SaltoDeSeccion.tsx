"use client";

import { useEffect } from "react";

/**
 * El salto entre el hero y Last Drop, en la home.
 *
 * Arriba de todo la página tiene **dos estados y nada en el medio**: o se ve el hero
 * entero, o se ve Last Drop desde su inicio. Cualquier gesto hacia abajo en el hero lleva a
 * Last Drop, y cualquier gesto hacia arriba estando en el inicio de Last Drop vuelve al
 * hero. De Last Drop para abajo el scroll es normal y esto no se mete.
 *
 * No dibuja nada: es solo los escuchas. Se monta únicamente en la home, que es la única
 * página con hero.
 *
 * Por qué no `scroll-snap` de CSS: el snap se aplica al contenedor entero, así que con
 * `mandatory` el resto de la página quedaría obligado a descansar en uno de los dos puntos
 * y no se podría llegar al footer. Queda anotado como excepción en DESIGN.md.
 */

/** Cuánto se ignora todo después de disparar un salto, para que la inercia no encadene dos. */
const CANDADO_MS = 800;

/** Mínimo recorrido del dedo para que cuente como gesto y no como un toque con temblor. */
const UMBRAL_TOUCH = 40;

/**
 * Margen para decidir "estoy en el inicio de Last Drop".
 *
 * No es cero porque la posición final de un scroll suave redondea, y en mobile el alto del
 * hero cambia cuando se esconde la barra del navegador.
 */
const TOLERANCIA = 4;

/** Después de este silencio se considera que el scroll terminó. */
const QUIETO_MS = 150;

/** Temblor que se deja pasar antes de leerle la dirección a un gesto táctil. */
const MINIMO_PARA_SABER_LA_DIRECCION = 5;

export function SaltoDeSeccion() {
  useEffect(() => {
    let bloqueadoHasta = 0;
    let inicioDelToque: number | null = null;
    /** El gesto en curso ya disparó su salto: lo que queda de él se ignora. */
    let gestoConsumido = false;
    let timerQuieto: ReturnType<typeof setTimeout> | undefined;

    /** Dónde arranca Last Drop. Se mide en cada evento: en mobile el hero cambia de alto. */
    function topeLastDrop(): number | null {
      const seccion = document.getElementById("last-drop");
      if (!seccion) return null;
      return Math.round(seccion.getBoundingClientRect().top + window.scrollY);
    }

    /** Mientras dura la transición, los eventos se tragan en vez de dejarlos pasar. */
    function enTransicion(): boolean {
      return Date.now() < bloqueadoHasta;
    }

    /**
     * Si no hay que meterse.
     *
     * El overlay se detecta por `body.overflow`, que es justo lo que ponen el menú y el
     * carrito al abrirse: así no hay que cablear un contexto nuevo solo para esto.
     */
    function noIntervenir(): boolean {
      if (document.body.style.overflow === "hidden") return true;

      const foco = document.activeElement;
      if (foco instanceof HTMLElement) {
        const etiqueta = foco.tagName;
        if (etiqueta === "INPUT" || etiqueta === "TEXTAREA" || etiqueta === "SELECT") return true;
        if (foco.isContentEditable) return true;
      }
      return false;
    }

    /**
     * Lleva a una de las dos posiciones.
     *
     * Sin pasar `behavior`: manda el `scroll-behavior` del documento, que en `globals.css`
     * vive dentro de `prefers-reduced-motion: no-preference`. Con movimiento reducido el
     * salto sale instantáneo solo, sin una segunda regla que mantener en paralelo.
     */
    function saltar(a: "hero" | "last-drop") {
      const tope = topeLastDrop();
      if (tope === null) return;

      bloqueadoHasta = Date.now() + CANDADO_MS;
      window.scrollTo({ top: a === "hero" ? 0 : tope });
    }

    /**
     * Qué hacer con un gesto, según dónde estamos.
     *
     * Devuelve true si el gesto se consumió, para que quien llama cancele el scroll nativo.
     */
    function manejar(haciaAbajo: boolean): boolean {
      const tope = topeLastDrop();
      if (tope === null) return false;

      const y = window.scrollY;

      // Arriba del inicio de Last Drop: hero, o la tierra de nadie del medio. En los dos
      // casos el gesto define a cuál de las dos posiciones se va.
      if (y < tope - TOLERANCIA) {
        saltar(haciaAbajo ? "last-drop" : "hero");
        return true;
      }

      // Justo en el inicio de Last Drop: para arriba se vuelve al hero, para abajo sigue
      // el scroll normal hacia el resto de la página.
      if (y <= tope + TOLERANCIA && !haciaAbajo) {
        saltar("hero");
        return true;
      }

      return false;
    }

    function alRodar(evento: WheelEvent) {
      if (noIntervenir() || evento.deltaY === 0) return;

      /*
       * Durante la transición el evento se **cancela**, no se ignora.
       *
       * Ignorarlo lo dejaba pasar al navegador, que lo scrolleaba por su cuenta encima del
       * salto en curso: un golpe de trackpad manda veinte eventos de inercia y la página
       * terminaba pasada de largo. Tragarlos es justamente para lo que está el candado.
       */
      if (enTransicion()) {
        evento.preventDefault();
        return;
      }

      if (manejar(evento.deltaY > 0)) evento.preventDefault();
    }

    function alTocar(evento: TouchEvent) {
      inicioDelToque = evento.touches[0]?.clientY ?? null;
      gestoConsumido = false;
    }

    /**
     * El dedo, mientras se mueve.
     *
     * Hay que cancelar el scroll nativo **antes** de que arranque. En cuanto el navegador
     * deja pasar un `touchmove`, el compositor toma el gesto y los eventos siguientes vienen
     * con `cancelable: false`: desde ahí ya no se puede frenar, y el scroll nativo sigue
     * corriendo por encima del salto en curso.
     */
    function alMover(evento: TouchEvent) {
      if (inicioDelToque === null || noIntervenir()) return;

      const actual = evento.touches[0]?.clientY;
      if (actual === undefined) return;

      /*
       * El resto del gesto, después de que ya disparó, se traga entero.
       *
       * Un swipe manda diez o quince `touchmove`. Si los que siguen al salto se dejan pasar,
       * el navegador arranca su propio scroll encima de la transición y la página termina
       * pasada de largo. Por eso el gesto no se "cierra" soltando el punto de inicio: se
       * marca como consumido y se sigue cancelando hasta que el dedo se levanta.
       */
      if (enTransicion() || gestoConsumido) {
        if (evento.cancelable) evento.preventDefault();
        return;
      }

      const tope = topeLastDrop();
      if (tope === null) return;

      const recorrido = inicioDelToque - actual;
      const y = window.scrollY;

      /*
       * En el hero se cancela desde el **primer** movimiento, sin esperar el umbral.
       *
       * El umbral decide si hay salto, no si el navegador puede scrollear: ahí arriba no
       * tiene nada que scrollear, porque los únicos destinos son quedarse o irse a Last
       * Drop. Esperando los 40px, el compositor ya se había quedado con el gesto.
       */
      if (y < tope - TOLERANCIA) {
        if (evento.cancelable) evento.preventDefault();
        if (Math.abs(recorrido) >= UMBRAL_TOUCH && manejar(recorrido > 0)) {
          gestoConsumido = true;
        }
        return;
      }

      /*
       * En el inicio de Last Drop solo se cancela el gesto que vuelve al hero: hacia abajo
       * el scroll tiene que seguir siendo del navegador. Hace falta saber la dirección, así
       * que se deja pasar un temblor de unos pocos píxeles antes de decidir.
       */
      if (Math.abs(recorrido) < MINIMO_PARA_SABER_LA_DIRECCION) return;
      if (y > tope + TOLERANCIA || recorrido > 0) return;

      if (evento.cancelable) evento.preventDefault();
      if (Math.abs(recorrido) >= UMBRAL_TOUCH && manejar(false)) gestoConsumido = true;
    }

    function alSoltar() {
      inicioDelToque = null;
    }

    function alTeclear(evento: KeyboardEvent) {
      if (noIntervenir() || evento.metaKey || evento.ctrlKey || evento.altKey) return;

      const abajo = evento.key === "ArrowDown" || evento.key === "PageDown";
      const arriba = evento.key === "ArrowUp" || evento.key === "PageUp";
      // La barra espaciadora baja, y con Shift sube. Es el atajo de siempre del navegador.
      const espacio = evento.key === " " || evento.key === "Spacebar";

      if (!abajo && !arriba && !espacio) return;

      if (enTransicion()) {
        evento.preventDefault();
        return;
      }

      const haciaAbajo = abajo || (espacio && !evento.shiftKey);
      if (manejar(haciaAbajo)) evento.preventDefault();
    }

    /**
     * Red de seguridad: que nunca quede a mitad de camino.
     *
     * Un scroll que viene de más abajo con inercia puede frenar en el medio sin que llegue
     * otro evento que lo resuelva. Cuando el scroll se queda quieto dentro de esa franja, se
     * va a la posición más cercana. Fuera de la franja esto no hace nada, así que el resto
     * de la página no se entera.
     */
    function alScrollear() {
      clearTimeout(timerQuieto);
      timerQuieto = setTimeout(() => {
        if (noIntervenir() || enTransicion()) return;

        const tope = topeLastDrop();
        if (tope === null) return;

        const y = window.scrollY;
        if (y <= 0 || y >= tope - TOLERANCIA) return;

        saltar(y > tope / 2 ? "last-drop" : "hero");
      }, QUIETO_MS);
    }

    // `passive: false` en los dos que cancelan; el resto puede ser pasivo y no traba nada.
    window.addEventListener("wheel", alRodar, { passive: false });
    window.addEventListener("touchmove", alMover, { passive: false });
    window.addEventListener("touchstart", alTocar, { passive: true });
    window.addEventListener("touchend", alSoltar, { passive: true });
    window.addEventListener("scroll", alScrollear, { passive: true });
    window.addEventListener("keydown", alTeclear);

    return () => {
      clearTimeout(timerQuieto);
      window.removeEventListener("wheel", alRodar);
      window.removeEventListener("touchmove", alMover);
      window.removeEventListener("touchstart", alTocar);
      window.removeEventListener("touchend", alSoltar);
      window.removeEventListener("scroll", alScrollear);
      window.removeEventListener("keydown", alTeclear);
    };
  }, []);

  return null;
}
