import Link from "next/link";

import { InstagramIcon } from "@/components/icons";
import { INSTAGRAM_URL } from "@/components/SiteNav";

const LEGALES = [
  { label: "Términos y condiciones", href: "/terminos" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Cambios y devoluciones", href: "/cambios" },
  { label: "Envíos", href: "/envios" },
];

/**
 * Footer del sitio: fondo ink, texto crema, todo en tipografía de etiqueta chica.
 *
 * Va en todas las páginas menos /proximamente, que es una pantalla sola y cerrada.
 *
 * El año se calcula en el servidor en cada request. Es un Server Component, así que no
 * hay riesgo de que el reloj del visitante y el del build no coincidan y React se queje
 * de la hidratación.
 */
export function Footer() {
  const año = new Date().getFullYear();

  return (
    <footer className="text-label bg-ink px-6 py-14 text-cream uppercase sm:px-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <p className="opacity-60">© {año} CYPHER CLTH. Todos los derechos reservados.</p>

        <nav aria-label="Información legal">
          <ul className="flex flex-col gap-1">
            {LEGALES.map((legal) => (
              <li key={legal.href}>
                <Link
                  href={legal.href}
                  // 44px en mobile; en desktop baja, pero nunca de 24px, que es el
                  // mínimo de área de puntero de WCAG 2.5.8. Antes daba 21px.
                  className="flex h-11 items-center opacity-70 transition-opacity hover:opacity-100 lg:h-6"
                >
                  {legal.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener"
            className="flex h-11 items-center gap-3 opacity-70 transition-opacity hover:opacity-100"
          >
            <InstagramIcon className="w-5" />
            @cypher.clth_
          </a>
          <p className="opacity-60">Envíos a todo el país</p>
        </div>
      </div>
    </footer>
  );
}
