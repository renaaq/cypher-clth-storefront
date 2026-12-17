"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { useCarrito } from "@/components/CartProvider";
import { Precio } from "@/components/Precio";
import { SizeGuide } from "@/components/SizeGuide";
import { INSTAGRAM_URL } from "@/components/SiteNav";
import { medidasDe } from "@/lib/medidas";
import type { ColorDeLinea, ProductDetail } from "@/lib/queries/products";
import { ordenarTalles } from "@/lib/talles";

type Variante = ProductDetail["variants"][number];

type VariantPickerProps = {
  variants: Variante[];
  basePrice: number;
  /** Porcentaje de descuento de la prenda (0 a 50). */
  descuento: number;
  productName: string;
  slug: string;
  /** Todos los colores de la línea. Vacío si la prenda no tiene línea. */
  coloresDeLaLinea: ColorDeLinea[];
};

const unicos = (valores: string[]) => [...new Set(valores)];

/**
 * Pastilla de talle: 56px de ancho mínimo y 44 de alto.
 *
 * El borde va al 50% y no al 30%: al 30% daba ~2:1 de contraste contra el hueso y WCAG
 * 1.4.11 pide 3:1 para lo que no es texto.
 */
const PASTILLA = "flex h-11 min-w-14 items-center justify-center px-4 border transition-colors";

const BOTON_LLENO =
  "flex h-14 w-full items-center justify-center text-cta uppercase transition-opacity";

/**
 * Selector de talle y color, más las acciones de compra.
 *
 * El stock sale siempre de la variante, nunca del producto: un talle sin stock se ve
 * deshabilitado y no se puede elegir, pero no se esconde, para que se sepa que existe y
 * que no hay.
 *
 * No se preselecciona talle cuando hay más de uno, y los botones **no se deshabilitan**
 * mientras falta elegirlo: un botón apagado no explica por qué está apagado. Se dejan
 * activos y al tocarlos aparece el reclamo, que además resalta las pastillas disponibles.
 *
 * Todavía no hay carrito (T12): las acciones llegan hasta el aviso de talle y nada más.
 */
export function VariantPicker({
  variants,
  basePrice,
  descuento,
  productName,
  slug,
  coloresDeLaLinea,
}: VariantPickerProps) {
  const colores = unicos(variants.map((variant) => variant.color));
  const talles = ordenarTalles(unicos(variants.map((variant) => variant.size)));

  const [color, setColor] = useState(colores[0] ?? "");
  const [talle, setTalle] = useState<string | null>(
    talles.length === 1 ? (talles[0] ?? null) : null,
  );
  const [reclamaTalle, setReclamaTalle] = useState(false);
  const { agregar, abrir } = useCarrito();
  const router = useRouter();
  const agregarRef = useRef<HTMLButtonElement>(null);

  const varianteDe = (unTalle: string, unColor: string) =>
    variants.find((variant) => variant.size === unTalle && variant.color === unColor);

  const elegida = talle ? varianteDe(talle, color) : undefined;
  const precio = elegida?.price ?? basePrice;
  const agotadaEntera = variants.every((variant) => variant.stock === 0);
  const medidas = medidasDe(slug);

  function elegirTalle(nuevo: string) {
    setTalle(nuevo);
    setReclamaTalle(false);
  }

  function cambiarColor(nuevo: string) {
    setColor(nuevo);
    // Si el talle elegido no existe o quedó sin stock en el color nuevo, se suelta: más
    // vale pedir que elija de nuevo que mostrar un stock que no corresponde.
    if (talle) {
      const enElNuevo = varianteDe(talle, nuevo);
      if (!enElNuevo || enElNuevo.stock === 0) {
        setTalle(null);
      }
    }
  }

  /**
   * Las dos acciones agregan lo mismo; lo que cambia es adónde llevan. Devuelve false
   * cuando falta elegir talle, para que quien llama no siga.
   *
   * Solo se guarda la variante y la cantidad. El nombre y el talle van como etiqueta para
   * poder nombrar la línea si la prenda se despublica; el precio no se guarda nunca: lo
   * relee el servidor al abrir el panel.
   */
  function agregarAlCarrito(): boolean {
    if (!talle || !elegida) {
      setReclamaTalle(true);
      return false;
    }
    agregar({
      variantId: elegida.id,
      cantidad: 1,
      etiqueta: { nombre: productName, talle },
    });
    return true;
  }

  function alAgregar() {
    if (agregarAlCarrito()) {
      abrir(agregarRef.current);
    }
  }

  function alComprar() {
    if (agregarAlCarrito()) {
      // El camino corto del que entra desde una story: agrega y va derecho a pagar.
      router.push("/checkout");
    }
  }

  return (
    <div>
      <Precio
        centesimos={precio}
        descuento={descuento}
        tachadoEntero={agotadaEntera}
        className="mt-6 opacity-80"
      />

      {/* Talles */}
      {talles.length > 1 ? (
        <fieldset className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <legend className="text-label uppercase opacity-60">Talle</legend>
            {medidas ? <SizeGuide productName={productName} medidas={medidas} /> : null}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            {talles.map((unTalle) => {
              const variante = varianteDe(unTalle, color);
              const agotado = !variante || variante.stock === 0;
              const activo = unTalle === talle;
              return (
                <button
                  key={unTalle}
                  type="button"
                  disabled={agotado}
                  onClick={() => elegirTalle(unTalle)}
                  aria-pressed={activo}
                  aria-label={agotado ? `Talle ${unTalle}, agotado` : `Talle ${unTalle}`}
                  className={`${PASTILLA} text-label uppercase ${
                    activo
                      ? "border-ink bg-ink text-cream"
                      : agotado
                        ? "cursor-not-allowed border-ink/15 text-ink/30 line-through"
                        : // Cuando falta elegir, las disponibles pasan a borde pleno: el
                          // reclamo señala adónde mirar, no solo qué pasó.
                          `${reclamaTalle ? "border-ink" : "border-ink/50"} hover:border-ink`
                  }`}
                >
                  {unTalle}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : talles[0] ? (
        <p className="text-label mt-10 uppercase opacity-60">Talle · {talles[0]}</p>
      ) : null}

      {/* Línea de estado */}
      {agotadaEntera ? (
        <p className="text-label mt-6 text-rojo uppercase">Agotada en todos los talles</p>
      ) : reclamaTalle ? (
        <p role="alert" className="text-label mt-6 uppercase">
          — Elegí un talle para seguir.
        </p>
      ) : !talle ? (
        <p className="text-label mt-6 uppercase opacity-60">Elegí un talle</p>
      ) : elegida && elegida.stock > 0 ? (
        <p className="text-label mt-6 uppercase">
          {elegida.stock === 1
            ? `Última unidad en talle ${talle}`
            : `Quedan ${elegida.stock} en talle ${talle}`}
        </p>
      ) : (
        <p className="text-label mt-6 text-rojo uppercase">Sin stock en talle {talle}</p>
      )}

      {/*
        Color.
        
        Cuando la prenda es parte de una línea, el selector muestra **todos** los colores
        de la línea y no solo los de esta prenda. Los de otra prenda son un `Link` y no un
        botón, porque cambiar de color ahí es cambiar de producto: otras fotos, otro
        stock, otro precio posible. Un botón que recarga la página entera mentiría sobre
        lo que hace.
      */}
      {coloresDeLaLinea.length > 1 ? (
        <fieldset className="mt-8">
          <legend className="text-label uppercase opacity-60">Color</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {coloresDeLaLinea.map((entrada) => {
              const activo = entrada.esDeEstaPrenda && entrada.color === color;
              const clases = `${PASTILLA} text-label uppercase ${
                activo ? "border-ink bg-ink text-cream" : "border-ink/50 hover:border-ink"
              } ${entrada.hayStock ? "" : "opacity-40"}`;

              return entrada.esDeEstaPrenda ? (
                <button
                  key={`${entrada.slug}-${entrada.color}`}
                  type="button"
                  onClick={() => cambiarColor(entrada.color)}
                  aria-pressed={activo}
                  className={clases}
                >
                  {entrada.color}
                </button>
              ) : (
                <Link
                  key={`${entrada.slug}-${entrada.color}`}
                  href={`/producto/${entrada.slug}`}
                  className={clases}
                >
                  {entrada.color}
                </Link>
              );
            })}
          </div>
        </fieldset>
      ) : colores.length > 1 ? (
        <fieldset className="mt-8">
          <legend className="text-label uppercase opacity-60">Color</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {colores.map((unColor) => {
              const hayStock = variants.some(
                (variant) => variant.color === unColor && variant.stock > 0,
              );
              const activo = unColor === color;
              return (
                <button
                  key={unColor}
                  type="button"
                  onClick={() => cambiarColor(unColor)}
                  aria-pressed={activo}
                  className={`${PASTILLA} text-label uppercase ${
                    activo ? "border-ink bg-ink text-cream" : "border-ink/50 hover:border-ink"
                  } ${hayStock ? "" : "opacity-40"}`}
                >
                  {unColor}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : colores[0] ? (
        <p className="text-label mt-6 uppercase opacity-60">Color · {colores[0]}</p>
      ) : null}

      {/* Acciones */}
      {agotadaEntera ? (
        <div className="mt-10">
          <button
            type="button"
            disabled
            className={`${BOTON_LLENO} cursor-not-allowed border border-rojo/60 text-rojo`}
          >
            Agotada
          </button>
          <p className="mt-6 max-w-[52ch] text-base leading-relaxed opacity-60">
            Lo que se agota no vuelve. Los drops nuevos salen primero en Instagram.
          </p>
          <div className="mt-6 flex flex-wrap gap-8">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="text-cta flex h-11 items-center border-b border-ink/80 uppercase transition-colors hover:border-ink"
            >
              @cypher.clth_
            </a>
            <Link
              href="/shop"
              className="text-cta flex h-11 items-center border-b border-ink/30 uppercase transition-colors hover:border-ink"
            >
              Ver el shop
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 flex flex-col gap-3">
          <button
            type="button"
            onClick={alComprar}
            className={`${BOTON_LLENO} bg-ink text-cream hover:opacity-88`}
          >
            Comprar
          </button>
          <button
            type="button"
            ref={agregarRef}
            onClick={alAgregar}
            className={`${BOTON_LLENO} border border-ink transition-colors hover:bg-ink hover:text-cream`}
          >
            Agregar al carrito
          </button>
          <p className="text-label mt-3 uppercase opacity-60">
            Envíos a todo el país. El stock se confirma al pagar.
          </p>
        </div>
      )}
    </div>
  );
}
