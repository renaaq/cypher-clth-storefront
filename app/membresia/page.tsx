import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PageFrame } from "@/components/PageFrame";
import { SectionTitle } from "@/components/SectionTitle";

/*
 * BORRADOR de la página de la membresía (tanda 5). Todavía no está enlazada desde ningún
 * lado y no se indexa: la membresía no funciona aún. Los textos y valores los
 * completa la marca.
 */
export const metadata: Metadata = {
  title: "Membresía — CYPHER CLTH",
  robots: { index: false, follow: false },
};

const NIVELES = [
  [10, 3000],
  [20, 2800],
  [30, 2600],
  [40, 2400],
  [50, 2200],
  [60, 2000],
  [70, 1800],
  [80, 1600],
  [90, 1400],
  [100, 1400],
] as const;

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="border-t border-ink/15 py-8">
      <h2 className="text-product uppercase">{titulo}</h2>
      <div className="mt-4 max-w-[68ch] space-y-3 text-base leading-relaxed">{children}</div>
    </section>
  );
}

export default function MembresiaPage() {
  return (
    <PageFrame>
      <main className="bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20">
        <SectionTitle as="h1" aside="Próximamente">
          Membresía
        </SectionTitle>
        <p className="mt-10 max-w-prose text-lg leading-relaxed">
          Cada compra suma. Juntá stickers y usalos como descuento en tu próxima prenda.
        </p>

        <div className="mt-12">
          <Bloque titulo="Cómo funciona">
            <p>
              Con tu primera compra creamos tu cuenta CYPHER con el mail que usaste. Cada compra de
              $ 1.199 o más (sin contar el envío) te suma un sticker, que vale 10%.
            </p>
          </Bloque>
          <Bloque titulo="Acumulación">
            <p>
              Un sticker por compra, sin importar cuántas prendas lleves. Podés juntar hasta 10
              stickers: 100%.
            </p>
          </Bloque>
          <Bloque titulo="Cómo usarlo">
            <p>
              Con tu sesión iniciada, en el checkout aplicás todo tu porcentaje sobre una sola
              prenda. Después del canje tu contador vuelve a 0.
            </p>
          </Bloque>
          <Bloque titulo="Límites">
            <p>El porcentaje se aplica a prendas de hasta este precio:</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-5">
              {NIVELES.map(([pct, tope]) => (
                <li key={pct} className="text-price">
                  {pct}% · $ {tope.toLocaleString("es-UY")}
                </li>
              ))}
            </ul>
          </Bloque>
          <Bloque titulo="Vigencia">
            <p>
              Los stickers duran 12 meses desde que te registrás. Al cumplirse, el contador vuelve a
              0.
            </p>
          </Bloque>
          <Bloque titulo="Condiciones">
            <p>
              Es personal e intransferible, no se cambia por dinero y no se combina con otras
              promociones. Si devolvés una compra, se descuenta el sticker que te dio.
            </p>
          </Bloque>
        </div>
      </main>
    </PageFrame>
  );
}
