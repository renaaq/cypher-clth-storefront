import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { PageFrame } from "@/components/PageFrame";
import { INSTAGRAM_URL } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Términos y condiciones — CYPHER CLTH",
  description: "Términos y condiciones de uso y de compra en CYPHER CLTH.",
};

export default function TerminosPage() {
  return (
    <PageFrame>
      <LegalPage title="Términos y condiciones">
        <h2>Quiénes somos</h2>
        <p>
          CYPHER CLTH es una marca de ropa de Uruguay. Este sitio (www.cypherclth.com) es su tienda
          online.
        </p>
        <p>
          Contacto: <a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a> ·{" "}
          <a href="tel:+59899000000">099 000 000</a> · Instagram{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
            @cypher.clth_
          </a>
        </p>

        <h2>Cómo comprar</h2>
        <ol>
          <li>Elegí la prenda y el talle, y agregala al carrito.</li>
          <li>
            En el checkout completá tus datos y elegí la forma de entrega. Si es envío a domicilio,
            va también la dirección.
          </li>
          <li>Pagás con Mercado Pago. Al iniciar el pago reservamos tu prenda por 15 minutos.</li>
          <li>
            Cuando Mercado Pago aprueba el pago, el pedido queda confirmado y te llega un mail con
            el detalle.
          </li>
        </ol>

        <h2>Precios y pago</h2>
        <ul>
          <li>Los precios están en pesos uruguayos y son finales.</li>
          <li>
            El envío se suma aparte y se muestra antes de pagar. En compras desde $ 2.500 es gratis.
          </li>
          <li>
            El pago se hace únicamente a través de Mercado Pago. Nosotros no vemos ni guardamos los
            datos de tu tarjeta.
          </li>
        </ul>

        <h2>Stock</h2>
        <p>
          Producimos en tandas chicas y el stock por talle es limitado. Si por algún motivo el pago
          se aprueba y la prenda ya no está disponible, te devolvemos el dinero completo.
        </p>

        <h2>Errores</h2>
        <p>
          Si una prenda se publica con un precio o una información claramente equivocada, podemos
          cancelar el pedido y devolverte el dinero completo.
        </p>

        <h2>Cambios y reclamos</h2>
        <p>
          Junto con el comprobante de compra te llega un link para hacer una{" "}
          <a href="/solicitud">solicitud de cambio o reclamo</a>. Las condiciones están en la{" "}
          <a href="/cambios">política de cambios y devoluciones</a>.
        </p>

        <h2>Aceptación</h2>
        <p>
          Al confirmar una compra aceptás estos términos, la política de cambios, la de envíos y la
          de privacidad.
        </p>

        <h2>Ley aplicable</h2>
        <p>Estos términos se rigen por las leyes de la República Oriental del Uruguay.</p>
      </LegalPage>
    </PageFrame>
  );
}
