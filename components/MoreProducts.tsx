import { ProductCard } from "@/components/ProductCard";
import { SectionTitle } from "@/components/SectionTitle";
import type { ProductSummary } from "@/lib/queries/products";

type MoreProductsProps = {
  products: ProductSummary[];
};

/**
 * "Más prendas", al pie del detalle.
 *
 * Desktop: la misma grilla del shop. Mobile: carril horizontal de tarjetas de 240px, para
 * no obligar a scrollear tres prendas enteras después de la ficha.
 *
 * Si no hay otras prendas activas la sección no se dibuja: un título sobre un hueco es
 * peor que no tener la sección.
 */
export function MoreProducts({ products }: MoreProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mt-24">
      <SectionTitle>Más prendas</SectionTitle>

      {/*
        Una sola lista: en mobile es un carril de tarjetas de 240px, y desde `sm` pasa a
        ser la grilla del shop. Dos árboles con `hidden` renderizaban las tres prendas dos
        veces, con sus imágenes repetidas en el DOM.
      */}
      <ul className="-mx-6 mt-10 flex gap-6 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <li key={product.id} className="w-[240px] shrink-0 sm:w-auto">
            <ProductCard
              product={product}
              href={`/producto/${product.slug}`}
              sizes="(min-width: 1024px) calc(33.33vw - 59px), (min-width: 640px) calc(50vw - 72px), 240px"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
