import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Cambios y devoluciones — CYPHER CLTH",
  description: "Política de cambios y devoluciones de CYPHER CLTH.",
};

export default function CambiosPage() {
  return (
    <PageFrame>
      <LegalPage title="Cambios y devoluciones">
        <p>
          Queremos que estés conforme con tu compra. Si algo no está bien, escribinos y lo
          resolvemos.
        </p>

        <h2>Derecho de arrepentimiento</h2>
        <p>
          Como es una compra a distancia, la Ley N.º 17.250 de Defensa del Consumidor te permite
          arrepentirte dentro de los 5 días hábiles siguientes a recibir la prenda, sin tener que
          explicar el motivo. En ese caso te devolvemos el total que pagaste. La prenda tiene que
          volver sin uso y en las mismas condiciones en que la recibiste.
        </p>

        <h2>Prendas con fallas o errores en el pedido</h2>
        <p>
          Si la prenda llega con una falla de fabricación, dañada, o no es la que compraste (modelo,
          color o talle distinto al del pedido), la cambiamos o te devolvemos el dinero, a tu
          elección. En estos casos el envío corre por nuestra cuenta.
        </p>

        <h2>Cambios por talle o color</h2>
        <p>
          Fuera de los casos anteriores, los cambios por talle o color se evalúan caso por caso,
          según el estado de la prenda y el stock disponible. La prenda tiene que estar sin uso, sin
          lavar y con sus etiquetas.
        </p>

        <h2>Cómo pedirlo</h2>
        <p>
          Junto con el comprobante de compra te llega un link para hacer una{" "}
          <a href="/solicitud">solicitud de cambio o reclamo</a>. Completala con tu número de pedido
          y contanos qué pasó. Analizamos cada caso y te respondemos por mail.
        </p>
        <p>
          También podés escribirnos a <a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a> o al{" "}
          <a href="tel:+59899000000">099 000 000</a>.
        </p>

        <h2>Devolución del dinero</h2>
        <p>
          Cuando corresponde una devolución, la hacemos por el mismo medio con el que pagaste
          (Mercado Pago).
        </p>

        <p>Nada de lo que dice esta página limita los derechos que te reconoce la ley.</p>
      </LegalPage>
    </PageFrame>
  );
}
