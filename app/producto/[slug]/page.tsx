import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Accordion } from "@/components/Accordion";
import { MoreProducts } from "@/components/MoreProducts";
import { PageFrame } from "@/components/PageFrame";
import { ProductGallery } from "@/components/ProductGallery";
import { SectionTitle } from "@/components/SectionTitle";
import { VariantPicker } from "@/components/VariantPicker";
import { formatPrice } from "@/lib/format";
import { ENVIOS_Y_CAMBIOS_EN_LA_FICHA } from "@/lib/legales";
import {
  getColoresDeLaLinea,
  getOtherActiveProducts,
  getProductBySlug,
} from "@/lib/queries/products";

// El stock no se cachea: un talle agotado tiene que reflejar la base en el momento, no
// un build viejo.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Prenda no encontrada — CYPHER CLTH" };
  }

  return {
    title: `${product.name} — CYPHER CLTH`,
    description:
      product.description ?? `${product.name}, ${formatPrice(product.basePrice)}. CYPHER CLTH.`,
  };
}

export default async function ProductoPage({ params }: PageProps<"/producto/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Slug inventado y prenda despublicada caen los dos acá: la query filtra por active.
  if (!product) {
    notFound();
  }

  const [otras, coloresDeLaLinea] = await Promise.all([
    getOtherActiveProducts(slug),
    getColoresDeLaLinea(product.lineaId, product.slug),
  ]);

  // Una indicación por línea; las vacías se descartan para que un salto de más en el
  // panel no deje una viñeta sola.
  const cuidados = (product.composicion ?? "")
    .split("\n")
    .map((linea) => linea.trim())
    .filter((linea) => linea.length > 0);

  return (
    <PageFrame>
      <main className="bg-hueso px-6 py-10 text-ink sm:px-14 sm:py-16">
        {/* Dos columnas en desktop: la galería se recorre y la información acompaña. */}
        <div className="lg:flex lg:items-start lg:gap-20">
          <div className="lg:min-w-0 lg:flex-1">
            <div className="lg:mx-auto lg:max-w-[600px]">
              <ProductGallery images={product.images} productName={product.name} />
            </div>
          </div>

          {/* sticky con el top del nav: si no, el bloque se pega al borde de la ventana. */}
          <div className="mt-2 lg:sticky lg:top-10 lg:mt-0 lg:w-[440px] lg:shrink-0">
            <SectionTitle as="h1">{product.name}</SectionTitle>

            <VariantPicker
              variants={product.variants}
              basePrice={product.basePrice}
              descuento={product.descuento}
              productName={product.name}
              slug={product.slug}
              coloresDeLaLinea={coloresDeLaLinea}
            />

            <div className="mt-12">
              <Accordion title="Descripción" defaultOpen>
                {product.description ? (
                  <p>{product.description}</p>
                ) : (
                  <p>[Descripción de la prenda: tela, corte y detalles. La escribe la marca.]</p>
                )}
              </Accordion>

              {/* La composición se guarda con una indicación por línea y se dibuja como
                  lista: son instrucciones de lavado, que se leen salteadas buscando una,
                  no como un párrafo corrido. */}
              <Accordion title="Composición y cuidado">
                {cuidados.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5">
                    {cuidados.map((linea) => (
                      <li key={linea}>{linea}</li>
                    ))}
                  </ul>
                ) : (
                  <p>[Composición de la tela y cuidados de lavado. Los pasa la marca.]</p>
                )}
              </Accordion>

              {/* Texto común a todas las prendas: la política es de la tienda, no de la
                  campera. Vive en lib/legales.ts. */}
              <Accordion title="Envíos y cambios">
                {ENVIOS_Y_CAMBIOS_EN_LA_FICHA.map((parrafo, i) => (
                  <p key={i} className={i > 0 ? "mt-4" : ""}>
                    {parrafo}
                  </p>
                ))}
              </Accordion>
            </div>
          </div>
        </div>

        <MoreProducts products={otras} />
      </main>
    </PageFrame>
  );
}
