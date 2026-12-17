import Link from "next/link";

import { SectionTitle } from "@/components/SectionTitle";
import { PageFrame } from "@/components/PageFrame";

/**
 * 404 con el sistema del sitio, en vez del que trae Next.
 *
 * Es global a propósito: cubre tanto una prenda que no existe o está despublicada como
 * cualquier otra ruta inventada.
 */
export default function NotFound() {
  return (
    <PageFrame>
      <main className="flex min-h-[60dvh] flex-col justify-center bg-hueso px-6 py-16 text-ink sm:px-14">
        <SectionTitle as="h1">No está</SectionTitle>

        <p className="text-label mt-8 uppercase opacity-60">
          Esta página no existe, o la prenda que buscabas ya no está publicada.
        </p>

        <div className="mt-10 flex flex-wrap gap-8">
          <Link
            href="/shop"
            className="text-cta flex h-11 items-center border-b border-ink/80 uppercase transition-colors hover:border-ink"
          >
            Ver la tienda
          </Link>
          <Link
            href="/"
            className="text-cta flex h-11 items-center border-b border-ink/30 uppercase transition-colors hover:border-ink"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </PageFrame>
  );
}
