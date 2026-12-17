import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { PageFrame } from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "Privacidad — CYPHER CLTH",
  description: "Qué datos pedimos, para qué los usamos y con quién se comparten.",
};

export default function PrivacidadPage() {
  return (
    <PageFrame>
      <LegalPage title="Privacidad">
        <h2>Qué datos pedimos</h2>
        <p>
          Para comprar: nombre, mail y teléfono. Si elegís envío a domicilio, también el
          departamento, la localidad, la dirección y las referencias. Con retiro en persona no
          pedimos dirección.
        </p>
        <p>
          Si hacés una <a href="/solicitud">solicitud de cambio o reclamo</a>, guardamos lo que nos
          escribas junto con el pedido al que corresponde, para poder responderte y tener registro
          de qué se resolvió.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Solo para procesar tu compra, enviarte el pedido, escribirte sobre él y responder tus
          solicitudes. No los vendemos ni los usamos para publicidad.
        </p>

        <h2>Cuánto los guardamos</h2>
        <p>
          Los pedidos y sus solicitudes se conservan mientras la tienda funcione: un pedido tiene
          que poder seguir contando qué se compró y a qué precio, y una solicitud, qué se resolvió.
          Podés pedir que los borremos, salvo lo que tengamos que conservar por obligación legal.
        </p>

        <h2>Con quién se comparten</h2>
        <p>Únicamente con los servicios que hacen funcionar la tienda:</p>
        <ul>
          <li>
            <strong>Mercado Pago</strong>, para procesar el pago. Los datos de tu tarjeta los maneja
            Mercado Pago, no nosotros.
          </li>
          <li>
            <strong>DAC o UES</strong>, para entregarte el paquete.
          </li>
          <li>
            <strong>Resend</strong>, para enviarte los mails del pedido.
          </li>
          <li>
            <strong>Vercel</strong> y <strong>Neon</strong>, donde funcionan el sitio y la base de
            datos.
          </li>
        </ul>

        <h2>Cookies</h2>
        <p>
          Usamos solo lo necesario para que el sitio y el carrito funcionen. No usamos cookies de
          publicidad ni de seguimiento.
        </p>

        <h2>Tus derechos</h2>
        <p>
          De acuerdo con la Ley N.º 18.331 de Protección de Datos Personales, podés pedir ver,
          corregir o borrar tus datos escribiendo a{" "}
          <a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a>.
        </p>
      </LegalPage>
    </PageFrame>
  );
}
