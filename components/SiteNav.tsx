"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

import { useCarrito } from "@/components/CartProvider";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { Flecha } from "@/components/Flecha";
import { CartIcon, CloseIcon, InstagramIcon, MenuIcon } from "@/components/icons";

const MENU_ITEMS = [
  { label: "Shop", href: "/shop" },
  { label: "Colecciones", href: "/colecciones" },
  { label: "Last Drop", href: "/#last-drop" },
  { label: "Contacto", href: "/contacto" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/cypher.clth_/";

// 44px de lado mínimo en todo lo que se toca.
const TOUCH_TARGET = "flex h-11 w-11 items-center justify-center";

// El logo mide 420x473 y se dibuja a 96px de alto: 96 * 420/473 = 86px de ancho.
const LOGO_SIZES = "86px";

type Variante = "overlay" | "solid";

const sinSuscripcion = () => () => {};

type SiteNavProps = {
  /**
   * `overlay` es la del diseño aprobado: crema, superpuesta a la foto del hero, sin barra
   * ni fondo. `solid` es la misma nav en ink sobre hueso, para las páginas que no tienen
   * foto detrás (/shop, /producto, las legales).
   */
  variant?: Variante;
  /** En false no se dibuja el logo del medio (el encabezado del shop lleva su propio título). */
  conLogo?: boolean;
};

/**
 * Nav del sitio: hamburguesa + SHOP a la izquierda, logo centrado, Instagram + carrito a
 * la derecha. La hamburguesa abre el menú a pantalla completa de design/04-menu.png.
 *
 * Es el único componente con estado del sistema de diseño, de ahí el "use client".
 *
 * En mobile "SHOP" no entra al lado del logo sin apretar los toques a menos de 44px, así
 * que ahí vive solo en el menú (sm:flex). Los dos íconos de la derecha sí entran.
 */
export function SiteNav({ variant = "overlay", conLogo = true }: SiteNavProps) {
  // El menú queda abierto solo en la página donde se abrió: al navegar se cierra solo.
  const pathname = usePathname();
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const open = abiertoEn === pathname;
  const setOpen = (abrir: boolean) => setAbiertoEn(abrir ? pathname : null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const carritoRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { cuantas, montado, abrir } = useCarrito();

  // Mismo motivo que en el carrito: el menú dice aria-modal y tiene que cumplirlo.
  useFocusTrap(open, menuRef);

  // El portal necesita el <body>, que en el servidor no existe: recién en el cliente.
  const montadoMenu = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAbiertoEn(null);
      }
    }

    // El menú tapa la página entera: que no se scrollee lo de atrás.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const esOverlay = variant === "overlay";

  // La overlay se apoya sobre la foto del hero, que la posiciona; la solid ocupa su lugar
  // en el flujo, arriba del contenido de la página.
  const posicion = esOverlay
    ? "absolute inset-x-0 top-0 z-30 text-cream"
    : "relative z-30 bg-hueso text-ink";

  return (
    <>
      {/*
        Grilla de tres columnas y no `flex justify-between`.
        
        Con flex, el logo queda en el centro del **espacio que sobra**, y ese espacio no es
        simétrico: a la derecha hay dos íconos y a la izquierda uno solo en mobile. El logo
        terminaba corrido unos 20px. Con `1fr auto 1fr` las dos columnas de los costados
        miden igual pase lo que pase adentro, así que el centro de la del medio es el
        centro de la pantalla. Vale para las dos variantes y también en desktop, donde a la
        izquierda se suma SHOP.
      */}
      <nav className={`grid grid-cols-[1fr_auto_1fr] items-center px-6 py-6 sm:px-12 ${posicion}`}>
        <div className="flex items-center gap-2 justify-self-start sm:gap-5">
          <button
            type="button"
            ref={menuButtonRef}
            onClick={() => setOpen(true)}
            aria-label="Abrir el menú"
            aria-expanded={open}
            aria-controls="menu-principal"
            className={`${TOUCH_TARGET} -ml-3`}
          >
            <MenuIcon className="w-7" />
          </button>

          {/*
            Volver al inicio: flecha + "Inicio". En la home no aparece (ya estás ahí). En
            celular va solo la flecha, porque al lado del logo no entra la palabra.
          */}
          {pathname !== "/" ? (
            <Link
              href="/"
              aria-label="Volver al inicio"
              className="text-cta flex h-11 items-center gap-2 border-b border-current/0 uppercase transition-colors hover:border-current/80"
            >
              <Flecha direccion="izquierda" className="w-5" />
              <span className="hidden sm:inline">Inicio</span>
            </Link>
          ) : null}
        </div>

        {conLogo ? (
          <Link
            href="/"
            aria-label="CYPHER CLTH, ir al inicio"
            className="flex items-center justify-self-center"
          >
            <Image
              src={esOverlay ? "/brand/logo-mark-cream.png" : "/brand/logo-mark-navy.png"}
              alt="CYPHER CLTH"
              width={420}
              height={473}
              // Se dibuja a 96px de alto, o sea 86px de ancho: sin `sizes` next/image cae
              // en el srcset por densidad y a 2x le pide 1080px a un logo de 86.
              sizes={LOGO_SIZES}
              // Eager para que no quede lazy estando arriba del fold, pero en prioridad
              // baja: Next precarga igual las imágenes eager, y ese preload corre contra el
              // de la foto del hero, que es el LCP de la home. El logo pesa unos pocos KB y
              // puede esperar; la foto no.
              loading="eager"
              fetchPriority="low"
              className="h-24 w-auto"
            />
          </Link>
        ) : (
          <span aria-hidden className="h-24" />
        )}

        <div className="flex items-center gap-1 justify-self-end sm:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener"
            aria-label="CYPHER CLTH en Instagram"
            className={TOUCH_TARGET}
          >
            <InstagramIcon className="w-6" />
          </a>

          <button
            type="button"
            ref={carritoRef}
            onClick={() => abrir(carritoRef.current)}
            aria-label={
              cuantas > 0
                ? `Carrito, ${cuantas} ${cuantas === 1 ? "prenda" : "prendas"}`
                : "Carrito"
            }
            aria-haspopup="dialog"
            className={`${TOUCH_TARGET} -mr-3 gap-1`}
          >
            <CartIcon className="w-6" />
            {/*
              El contador se dibuja recién después de montar. El carrito vive en
              localStorage, que el servidor no puede leer: pintarlo en el HTML sería
              inventar un número y que React se queje al hidratar. Sin globito ni círculo,
              como dice el diseño.
            */}
            {montado && cuantas > 0 ? (
              <span className="text-label" aria-hidden>
                {cuantas}
              </span>
            ) : null}
          </button>
        </div>
      </nav>

      {/*
        El menú se dibuja en el <body> con un portal. Antes vivía adentro de la portada y
        del encabezado del shop, que arman su propio apilado (isolate, z-index): por más
        z-50 que tuviera, lo que venía después en la página (la flecha, Last Drop) le
        pasaba por encima y quedaba trabado. Desde el <body> queda arriba de todo.
      */}
      {montadoMenu
        ? createPortal(
            <div
              id="menu-principal"
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menú principal"
              hidden={!open}
              className="menu-capa fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[rgba(11,11,15,0.97)] text-cream"
            >
              <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center px-6 py-6 sm:px-12">
                <button
                  type="button"
                  ref={closeButtonRef}
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar el menú"
                  className={`${TOUCH_TARGET} -ml-3 justify-self-start`}
                >
                  <CloseIcon className="w-7" />
                </button>
                <Image
                  src="/brand/logo-mark-cream.png"
                  alt=""
                  width={420}
                  height={473}
                  sizes={LOGO_SIZES}
                  aria-hidden
                  className="h-20 w-auto opacity-90 sm:h-24"
                />
                <span />
              </div>

              <nav aria-label="Secciones" className="flex flex-1 items-center px-6 py-8 sm:px-14">
                <ul className="space-y-3">
                  {MENU_ITEMS.map((item, i) => (
                    <li
                      key={item.href}
                      className="menu-item"
                      style={{ animationDelay: `${60 + i * 60}ms` }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="text-menu block uppercase transition-opacity hover:opacity-70"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 px-6 pb-8 sm:px-14">
                <p className="text-label uppercase opacity-60">Envíos a todo el país</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener"
                  className="text-label uppercase opacity-80 hover:opacity-100"
                >
                  @cypher.clth_
                </a>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
