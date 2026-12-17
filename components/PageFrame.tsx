import type { ReactNode } from "react";

import { CintaDeEnvio } from "@/components/CintaDeEnvio";
import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";

type PageFrameProps = {
  children: ReactNode;
  /**
   * `solid` pone la nav arriba del contenido, que es lo que necesitan las páginas sin foto
   * de fondo. `overlay` no dibuja nav acá: la página ya la trae superpuesta a su propia
   * imagen, como hace la home dentro de `<Intro>`.
   */
  nav?: "solid" | "overlay";
};

/**
 * Marco común del sitio: nav arriba, contenido en el medio, footer abajo.
 *
 * Existe para que nav y footer se declaren una sola vez por página en vez de repetirse en
 * cada archivo, y para que /proximamente pueda quedar afuera simplemente no usándolo.
 */
export function PageFrame({ children, nav = "solid" }: PageFrameProps) {
  return (
    <>
      {/*
        La cinta va arriba de todo, también en `overlay`: es la única parte que no se
        superpone a la foto. En la home eso hace que el hero arranque 36px más abajo, y por
        eso el hero descuenta `--alto-cinta` de su propio alto.
      */}
      <CintaDeEnvio />
      {nav === "solid" ? <SiteNav variant="solid" /> : null}
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
