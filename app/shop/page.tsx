import type { Metadata } from "next";

import { PageFrame } from "@/components/PageFrame";
import { ProductCard } from "@/components/ProductCard";
import { EncabezadoShop } from "@/components/EncabezadoShop";
import { INSTAGRAM_URL } from "@/components/SiteNav";
import { getAparienciaShop, ordenarPrendas } from "@/lib/queries/apariencia";
import { getActiveProducts } from "@/lib/queries/products";

export const metadata: Metadata = {
  title: "Shop — CYPHER CLTH",
  description: "Todas las prendas de CYPHER CLTH. Envíos a todo el país.",
};

// El catálogo sale de la base en cada visita: activar o desactivar una prenda tiene que
// verse sin redeploy.
export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const [publicadas, apariencia] = await Promise.all([getActiveProducts(), getAparienciaShop()]);
  // El orden lo elige la marca en el panel (Configuración > Apariencia > Shop).
  const products = ordenarPrendas(publicadas, apariencia.ordenPrendas);

  return (
    <PageFrame nav="overlay">
      <EncabezadoShop apariencia={apariencia} />
      {/* Fondo hueso liso: el patrón es la firma de Last Drop y acá no va. El alto lo
          gobierna el marco, así que no hace falta forzar 100dvh: con nav y footer arriba y
          abajo, forzarlo solo agregaba scroll en una grilla corta. */}
      <main className="overflow-x-clip bg-hueso px-6 py-16 text-ink sm:px-14 sm:py-20">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                className="entra-desde-izquierda"
                style={{ animationDelay: `${(products.length - 1 - index) * 90}ms` }}
                product={product}
                href={`/producto/${product.slug}`}
                headingLevel="h2"
                // Solo la primera. En desktop entran tres en pantalla, pero en mobile se ve
                // una sola: precargar tres es pedirle a la red del teléfono dos imágenes
                // que no se están mirando, justo cuando se decide el LCP. Las otras dos las
                // descubre el parser en el mismo HTML y llegan igual.
                priority={index === 0}
              />
            ))}
          </div>
        ) : (
          <div className="max-w-prose">
            <p className="text-product uppercase">Todavía no hay prendas publicadas</p>
            <p className="text-price mt-4 opacity-60">
              El próximo drop se anuncia primero en Instagram.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="text-cta mt-8 inline-flex h-11 items-center border-b border-ink/80 uppercase transition-colors hover:border-ink"
            >
              @cypher.clth_
            </a>
          </div>
        )}
      </main>
    </PageFrame>
  );
}
