"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { useCarrito } from "@/components/CartProvider";
import { CheckoutForm, DATOS_VACIOS, type Campo, type Datos } from "@/components/CheckoutForm";
import { CheckoutHeader } from "@/components/CheckoutHeader";
import { CheckoutSummary } from "@/components/CheckoutSummary";
import { Footer } from "@/components/Footer";
import { SectionTitle } from "@/components/SectionTitle";
import { iniciarPago } from "@/lib/actions/checkout";
import { entregaPorDefecto, opcionPorId, type OpcionDeEnvio } from "@/lib/envios";
import { MAXIMO_POR_TALLE, MAXIMO_UNIDADES } from "@/lib/reservas";

/**
 * Checkout.
 *
 * Es cliente porque el carrito vive en el navegador: el servidor no puede saber qué hay
 * adentro. Al entrar se revalida contra la base, igual que al abrir el panel, porque
 * **agregar al carrito no reserva stock**.
 *
 * Nada de lo que se escribe acá se guarda todavía. El pedido llega en T14 y el pago con
 * Mercado Pago en T17; por ahora el botón valida y avisa.
 */
/**
 * @param pagoRechazado Mercado Pago rechazó el pago en el acto y volvió acá. El carrito
 * sigue intacto: nunca se vació, porque solo se vacía cuando el pedido existe.
 */
export function CheckoutClient({
  opciones,
  pagoRechazado = false,
}: {
  /**
   * Las formas de entrega, ya resueltas en el servidor. El retiro en persona aparece acá
   * solo si está prendido en el panel, y el servidor lo vuelve a comprobar al cobrar.
   */
  opciones: OpcionDeEnvio[];
  pagoRechazado?: boolean;
}) {
  const { lineas, resueltas, montado, yaResolvio, revalidar } = useCarrito();
  const router = useRouter();
  const [datos, setDatos] = useState<Datos>({
    ...DATOS_VACIOS,
    envio: entregaPorDefecto(opciones),
  });
  const [errorDelServidor, setErrorDelServidor] = useState<string | undefined>();
  const [enviando, empezar] = useTransition();
  /**
   * La guarda contra el doble toque va en un ref, no en `enviando`.
   *
   * `enviando` viene de `useTransition` y solo cambia en el render siguiente: dos clics
   * en el mismo tick ven los dos `enviando === false` y crean dos pedidos. El ref se
   * escribe al instante, que es lo único que llega a tiempo.
   */
  const enviandoRef = useRef(false);

  // Al entrar se revalida contra la base, igual que al abrir el panel: agregar al
  // carrito no reserva stock, así que lo que había puede haber cambiado.
  useEffect(() => {
    if (montado) revalidar();
  }, [montado, revalidar]);

  // Con el carrito vacío no hay nada que pagar. `replace` y no `push` para que el botón
  // de atrás no devuelva a una página que va a volver a rebotar.
  useEffect(() => {
    if (montado && lineas.length === 0) {
      router.replace("/shop");
    }
  }, [montado, lineas.length, router]);

  const cobrables = resueltas.filter((linea) => !linea.agotada);
  const subtotal = cobrables.reduce(
    (total, linea) => total + linea.precioUnitario * linea.cantidad,
    0,
  );
  const envio = opcionPorId(opciones, datos.envio || null);

  function cambiar(campo: Campo, valor: string) {
    setDatos((previos) => ({ ...previos, [campo]: valor }));
    setErrorDelServidor(undefined);
  }

  /**
   * Crea el pedido.
   *
   * Lo que viaja son ids y cantidades: los precios, el envío y el total los recalcula el
   * servidor contra la base. El carrito **no** se vacía acá, sino al llegar a la página
   * del pedido: si esto falla, quien compraba lo encuentra intacto.
   */
  function confirmar() {
    if (enviandoRef.current) return;
    enviandoRef.current = true;
    setErrorDelServidor(undefined);
    empezar(async () => {
      const resultado = await iniciarPago(
        cobrables.map((linea) => ({ variantId: linea.variantId, cantidad: linea.cantidad })),
        {
          email: datos.email.trim(),
          telefono: datos.telefono.trim(),
          nombre: datos.nombre.trim(),
          // En un retiro no van: el servidor igual recalcula contra la forma de entrega.
          ...(envio?.tipo === "RETIRO"
            ? {}
            : {
                departamento: datos.departamento,
                localidad: datos.localidad.trim(),
                direccion: datos.direccion.trim(),
                referencias: datos.referencias.trim() || undefined,
              }),
        },
        datos.envio,
        datos.terminos === "si",
      );

      if (resultado.ok) {
        // No se libera el ref: ya estamos yendo a Mercado Pago y no hay que permitir otro
        // intento, que reservaría el stock dos veces.
        window.location.href = resultado.url;
        return;
      }

      enviandoRef.current = false;
      setErrorDelServidor(
        resultado.motivo === "sin-stock"
          ? resultado.detalle
            ? `Se quedaron sin ${resultado.detalle} mientras comprabas. Revisá el carrito.`
            : "Alguna prenda se quedó sin stock mientras comprabas. Revisá el carrito."
          : resultado.motivo === "limite"
            ? `Podés llevar hasta ${MAXIMO_POR_TALLE} por talle y ${MAXIMO_UNIDADES} prendas por compra. Ajustá el carrito.`
            : resultado.motivo === "demasiadas"
              ? "Hay varias compras empezadas sin pagar desde tu conexión o con tu mail. Terminá la que tenés abierta o esperá unos minutos y probá de nuevo."
              : resultado.motivo === "contacto-invalido"
                ? "Revisá el mail, el teléfono y el nombre: alguno quedó incompleto."
                : resultado.motivo === "sin-terminos"
                  ? "Marcá la casilla de términos y privacidad para poder pagar."
                  : resultado.motivo === "carrito-vacio"
                    ? "El carrito quedó vacío. Elegí algo antes de confirmar."
                    : resultado.motivo === "demo"
                      ? "Esta es una versión de demostración: el pago está deshabilitado. La tienda real está en cypherclth.com."
                      : resultado.motivo === "mercadopago"
                        ? "No pudimos abrir el pago. Probá de nuevo en un momento; no se te cobró nada."
                        : "No pudimos empezar la compra. Probá de nuevo en un momento.",
      );
    });
  }

  // Mientras se revisa el carrito o se está yendo al shop, la página no se dibuja a
  // medias: mostrar un formulario que en un instante desaparece es peor que esperar.
  /*
   * Solo la primera espera vacía la pantalla. `revalidando` vuelve a ponerse en true cada
   * vez que se abre el panel desde "Editar", y tenerlo acá hacía que el formulario entero
   * desapareciera un instante: la página parpadeaba y el botón que abrió el panel dejaba
   * de existir, así que al cerrar el foco caía al body. `yaResolvio` ya cubre la primera
   * carga; las revalidaciones siguientes actualizan los números en su lugar.
   */
  const esperando = !montado || !yaResolvio || lineas.length === 0;

  return (
    <>
      <CheckoutHeader />

      <div className="flex-1">
        <main className="bg-hueso px-6 pt-4 pb-16 text-ink sm:px-14 sm:pb-20">
          <SectionTitle as="h1">Finalizar compra</SectionTitle>

          {/*
            El alto mínimo está reservado desde el primer pintado. El carrito vive en el
            navegador, así que el servidor no puede saber si hay que dibujar el formulario
            y hay un instante de "revisando"; sin reservar el espacio, al aparecer el
            formulario el footer pegaba un salto y el CLS se iba a 0,58.
          */}
          <div className="min-h-[1100px] lg:min-h-[900px]">
            {esperando ? (
              <p className="text-label mt-12 uppercase opacity-60" role="status">
                {lineas.length === 0 && montado
                  ? "El carrito está vacío…"
                  : "Revisando el carrito…"}
              </p>
            ) : (
              <>
                {pagoRechazado ? (
                  <p role="alert" className="text-label mt-10 max-w-[60ch] uppercase">
                    — El pago no se aprobó, así que no se te cobró nada y tu carrito quedó como
                    estaba. Probá con otro medio de pago o revisá los datos de la tarjeta.
                  </p>
                ) : null}

                <div className="mt-10 lg:flex lg:items-start lg:gap-20">
                  {/*
                  Un solo resumen. En el DOM va antes del formulario, que es el orden de
                  mobile: primero qué estoy comprando, después los datos. En desktop se
                  corre a la derecha con `order`, sin duplicar el marcado.
                */}
                  <CheckoutSummary lineas={cobrables} subtotal={subtotal} envio={envio} />

                  <CheckoutForm
                    subtotal={subtotal}
                    opciones={opciones}
                    aceptoTerminos={datos.terminos === "si"}
                    onAceptarTerminos={(valor) => cambiar("terminos", valor ? "si" : "")}
                    datos={datos}
                    onCambio={cambiar}
                    puedePagar={cobrables.length > 0}
                    onConfirmar={confirmar}
                    enviando={enviando}
                    errorDelServidor={errorDelServidor}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}
