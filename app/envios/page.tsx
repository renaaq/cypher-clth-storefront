import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Envíos — CYPHER CLTH",
  description: "Cómo y cuándo enviamos los pedidos de CYPHER CLTH.",
};

export default function EnviosPage() {
  return (
    <PageFrame>
      <LegalPage title="Envíos">
        <ul>
          <li>Enviamos a todo Uruguay por DAC o UES.</li>
          <li>
            El envío cuesta $ 280 y se suma al total antes de pagar. En compras desde $ 2.500, el
            envío es gratis.
          </li>
          <li>El despacho puede demorar hasta 48 horas una vez recibido el pago.</li>
          <li>
            Cuando el pedido se despacha, te mandamos un mail con la empresa de envío y el número de
            rastreo.
          </li>
          <li>Los plazos de entrega dependen de la empresa de envío y de tu localidad.</li>
          <li>
            Revisá bien la dirección antes de pagar: el pedido se envía a la dirección que indicás
            en el checkout.
          </li>
          <li>
            Si en el checkout aparece la opción de retiro en persona, es gratis y se coordina por
            WhatsApp después de la compra.
          </li>
        </ul>
      </LegalPage>
    </PageFrame>
  );
}
