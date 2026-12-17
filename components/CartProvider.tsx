"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import {
  contarPrendas,
  fotoDelCarrito,
  fotoEnElServidor,
  guardarCarrito,
  leerCarrito,
  suscribirseAlCarrito,
  type LineaGuardada,
} from "@/lib/carrito";
import { resolverCarrito, type LineaResuelta } from "@/lib/queries/cart";
import { MAXIMO_POR_TALLE } from "@/lib/reservas";

type Carrito = {
  /** Lo que está guardado en el navegador. */
  lineas: LineaGuardada[];
  /** Lo mismo resuelto contra la base: precios, stock y nombres de verdad. */
  resueltas: LineaResuelta[];
  /** Cuántas prendas, para el contador del nav. */
  cuantas: number;
  abierto: boolean;
  revalidando: boolean;
  /** True después de la primera revalidación, haya salido bien o mal. */
  yaResolvio: boolean;
  /** False hasta que el componente montó en el navegador. Ver el contador del nav. */
  montado: boolean;
  agregar: (linea: LineaGuardada) => void;
  cambiarCantidad: (variantId: string, cantidad: number) => void;
  quitar: (variantId: string) => void;
  /** Deja el carrito vacío. Se usa cuando el pedido ya quedó creado en la base. */
  vaciar: () => void;
  abrir: (disparador?: HTMLElement | null) => void;
  cerrar: () => void;
  /** Revalida contra la base sin abrir el panel. Lo usa /checkout al entrar. */
  revalidar: () => void;
  /**
   * True si esta pestaña ya navegó dentro del sitio, así que `router.back()` va a caer en
   * una página nuestra y no afuera.
   */
  hayHistorialInterno: () => boolean;
};

const CarritoContext = createContext<Carrito | null>(null);

export function useCarrito(): Carrito {
  const ctx = useContext(CarritoContext);
  if (!ctx) {
    throw new Error("useCarrito necesita estar dentro de <CartProvider>.");
  }
  return ctx;
}

/**
 * Estado del carrito.
 *
 * Sin librería de estado global: son cuatro operaciones sobre un array chico y un
 * contexto alcanza. Cuando lleguen las cuentas (Fase 3) esto se fusiona con el carrito
 * guardado en la base, y recién ahí conviene revisar la decisión.
 *
 * El stock nunca se decide acá. `resolverCarrito` es una server action: el navegador
 * manda los ids y el servidor contesta qué hay. Al abrir el panel se revalida, porque
 * entre que alguien agregó algo y vuelve a mirarlo el stock pudo cambiar: **agregar al
 * carrito no reserva nada**.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  // El carrito vive en localStorage, que es un store externo a React. `useSyncExternalStore`
  // es el hook hecho para eso: en el servidor devuelve el carrito vacío y en el navegador
  // el de verdad, sin que haya un render intermedio que no coincida con el HTML.
  const lineas = useSyncExternalStore(suscribirseAlCarrito, fotoDelCarrito, fotoEnElServidor);
  // Lo mismo para saber si ya montamos: en el servidor false, en el navegador true.
  const montado = useSyncExternalStore(
    suscribirseAlCarrito,
    () => true,
    () => false,
  );

  const [resueltas, setResueltas] = useState<LineaResuelta[]>([]);
  const [abierto, setAbierto] = useState(false);
  const [revalidando, setRevalidando] = useState(false);
  const [yaResolvio, setYaResolvio] = useState(false);
  const disparadorRef = useRef<HTMLElement | null>(null);

  /*
   * Cuántas veces se navegó dentro del sitio en esta pestaña.
   *
   * No sirve `document.referrer`: en el App Router las navegaciones son del lado del
   * cliente y el referrer se queda con el del documento original. Tampoco
   * `history.length`, que cuenta también lo que había antes de entrar. Contarlo acá
   * funciona porque el provider vive en el layout y no se desmonta entre páginas.
   */
  const pathname = usePathname();
  const primerPathname = useRef(pathname);
  const navegaciones = useRef(0);

  useEffect(() => {
    if (pathname !== primerPathname.current) {
      navegaciones.current += 1;
      primerPathname.current = pathname;
    }
  }, [pathname]);

  /*
   * El contador cubre las navegaciones del cliente, pero no el caso de entrar a una
   * página con una carga completa viniendo de otra del sitio: ahí el documento es nuevo y
   * el contador arranca en cero, aunque el historial del navegador sí tenga adónde
   * volver. Para eso sirve el referrer, que en una carga completa sí viene.
   */
  const referrerEsDelSitio = useRef(false);
  useEffect(() => {
    try {
      referrerEsDelSitio.current =
        !!document.referrer && new URL(document.referrer).origin === window.location.origin;
    } catch {
      referrerEsDelSitio.current = false;
    }
  }, []);

  // guardarCarrito avisa al store, así que no hace falta tocar estado acá.
  const escribir = useCallback((nuevas: LineaGuardada[]) => {
    guardarCarrito(nuevas);
  }, []);

  const revalidar = useCallback(async (actuales: LineaGuardada[]) => {
    setRevalidando(true);
    try {
      const resueltasNuevas = await resolverCarrito(actuales);
      setResueltas(resueltasNuevas);

      // Si el stock bajó por debajo de lo que había en el carrito, lo guardado se ajusta
      // para que no vuelva a pedir de más en la próxima apertura. Las agotadas quedan
      // como están: la decisión de sacarlas es de quien compra, no nuestra.
      const ajustadas = actuales.map((linea) => {
        const resuelta = resueltasNuevas.find((r) => r.variantId === linea.variantId);
        return resuelta && resuelta.ajustada ? { ...linea, cantidad: resuelta.cantidad } : linea;
      });
      if (ajustadas.some((linea, i) => linea.cantidad !== actuales[i]?.cantidad)) {
        guardarCarrito(ajustadas);
      }
    } catch {
      // Si la base no contesta, el panel muestra lo que hay sin resolver en vez de
      // quedarse en blanco. El aviso lo da el propio panel.
      setResueltas([]);
    } finally {
      setRevalidando(false);
      // Se marca igual si falló: quien espera necesita saber que ya se intentó, no que
      // salió bien. Si no, la pantalla de "revisando" no se va nunca.
      setYaResolvio(true);
    }
  }, []);

  const abrir = useCallback(
    (disparador?: HTMLElement | null) => {
      disparadorRef.current = disparador ?? null;
      setAbierto(true);
      void revalidar(leerCarrito());
    },
    [revalidar],
  );

  // Estable, para que quien la use pueda ponerla en las dependencias de un efecto sin
  // que se dispare en cada render.
  const revalidarAhora = useCallback(() => {
    void revalidar(leerCarrito());
  }, [revalidar]);

  const cerrar = useCallback(() => {
    setAbierto(false);
    // El foco vuelve al botón que abrió el panel; si no, queda suelto en el body.
    disparadorRef.current?.focus();
  }, []);

  const agregar = useCallback(
    (linea: LineaGuardada) => {
      const actuales = leerCarrito();
      const yaEsta = actuales.find((l) => l.variantId === linea.variantId);
      const nuevas = yaEsta
        ? actuales.map((l) =>
            l.variantId === linea.variantId
              ? { ...l, cantidad: Math.min(l.cantidad + linea.cantidad, MAXIMO_POR_TALLE) }
              : l,
          )
        : [...actuales, { ...linea, cantidad: Math.min(linea.cantidad, MAXIMO_POR_TALLE) }];
      escribir(nuevas);
      return nuevas;
    },
    [escribir],
  );

  const cambiarCantidad = useCallback(
    (variantId: string, cantidad: number) => {
      if (cantidad < 1) return;
      const nuevas = lineas.map((l) => (l.variantId === variantId ? { ...l, cantidad } : l));
      escribir(nuevas);
      setResueltas((previas) =>
        previas.map((r) =>
          r.variantId === variantId
            ? { ...r, cantidad, ajustada: false, cantidadPedida: cantidad }
            : r,
        ),
      );
    },
    [lineas, escribir],
  );

  const quitar = useCallback(
    (variantId: string) => {
      escribir(lineas.filter((l) => l.variantId !== variantId));
      setResueltas((previas) => previas.filter((r) => r.variantId !== variantId));
    },
    [lineas, escribir],
  );

  const vaciar = useCallback(() => {
    escribir([]);
    setResueltas([]);
  }, [escribir]);

  const valor: Carrito = {
    lineas,
    resueltas,
    cuantas: contarPrendas(lineas),
    abierto,
    revalidando,
    yaResolvio,
    montado,
    agregar: (linea) => {
      agregar(linea);
    },
    cambiarCantidad,
    quitar,
    vaciar,
    abrir,
    cerrar,
    revalidar: revalidarAhora,
    hayHistorialInterno: () => navegaciones.current > 0 || referrerEsDelSitio.current,
  };

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>;
}
