import type { ReactNode } from "react";

/**
 * Envuelve cada página y se vuelve a montar en cada navegación: así el contenido nuevo
 * aparece con un fundido corto en vez de saltar de golpe. Es flex para no romper el
 * pie de página pegado abajo (el body es una columna flex).
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="pagina-aparece flex flex-1 flex-col">{children}</div>;
}
