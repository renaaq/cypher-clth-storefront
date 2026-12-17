"use client";

import { useRef, useState } from "react";

import { Field, SelectField } from "@/components/Field";
import {
  costoDeEntrega,
  DEPARTAMENTOS,
  faltaParaEnvioGratis,
  NOTA_DE_ENVIO,
  opcionPorId,
  type OpcionDeEnvio,
} from "@/lib/envios";
import { FORMA_DE_MAIL } from "@/lib/contacto";
import { formatPrice } from "@/lib/format";
// El número sale de la constante y no del texto: si cambia el vencimiento, cambia acá.
import { MINUTOS_DE_RESERVA } from "@/lib/reservas";

export type Campo =
  | "email"
  | "telefono"
  | "nombre"
  | "departamento"
  | "localidad"
  | "direccion"
  | "referencias"
  | "envio"
  | "terminos";

export type Datos = Record<Campo, string>;

export const DATOS_VACIOS: Datos = {
  email: "",
  telefono: "",
  nombre: "",
  departamento: "",
  localidad: "",
  direccion: "",
  referencias: "",
  envio: "",
  terminos: "",
};

/**
 * Validación de un campo.
 *
 * Los mensajes dicen qué pasa y qué hacer, en la voz del sitio: "Al mail le falta la @.",
 * no "Formato inválido". Devuelve undefined cuando está bien.
 */
export function validar(campo: Campo, datos: Datos): string | undefined {
  const valor = datos[campo].trim();

  switch (campo) {
    case "email":
      if (!valor) return "Necesitamos tu mail para mandarte la confirmación.";
      if (!valor.includes("@"))
        return "Al mail le falta la @. Revisalo para recibir la confirmación.";
      if (!FORMA_DE_MAIL.test(valor)) return "Ese mail no parece completo. Revisalo.";
      return undefined;
    case "telefono":
      if (!valor) return "Dejanos un teléfono para coordinar la entrega.";
      // Uruguay: 8 o 9 dígitos, con o sin espacios y guiones.
      if (valor.replace(/[\s-]/g, "").replace(/^\+598/, "").length < 8) {
        return "Ese teléfono parece corto. Revisalo.";
      }
      return undefined;
    case "nombre":
      if (!valor) return "Poné tu nombre y apellido.";
      if (!valor.includes(" ")) return "Falta el apellido.";
      return undefined;
    case "departamento":
      return valor ? undefined : "Elegí el departamento.";
    case "localidad":
      return valor ? undefined : "Poné la localidad o el barrio.";
    case "direccion":
      return valor ? undefined : "Poné la calle y el número.";
    case "envio":
      return valor ? undefined : "Elegí una forma de entrega.";
    case "terminos":
      // La casilla viaja como "si"/"" para no sacar a `Datos` de ser un Record de strings.
      return valor ? undefined : "Marcá la casilla para poder pagar.";
    case "referencias":
      return undefined;
  }
}

/** Siempre: hacen falta para contactar a quien compra, se entregue como se entregue. */
const SIEMPRE: Campo[] = ["email", "telefono", "nombre", "envio", "terminos"];

/** Solo cuando hay que mandar algo a algún lado. */
const DE_LA_DIRECCION: Campo[] = ["departamento", "localidad", "direccion"];

function obligatorios(pideDireccion: boolean): Campo[] {
  return pideDireccion ? [...SIEMPRE, ...DE_LA_DIRECCION] : SIEMPRE;
}

const BOTON_LLENO =
  "flex h-14 w-full items-center justify-center text-cta uppercase transition-opacity";

type CheckoutFormProps = {
  /** Las formas de entrega que se ofrecen. Vienen del servidor, nunca del navegador. */
  opciones: OpcionDeEnvio[];
  /**
   * El subtotal de prendas, en centésimos. Hace falta para el costo del envío: desde
   * `ENVIO_GRATIS_DESDE` no se cobra, así que el precio de cada opción depende de cuánto
   * se lleva y no se puede leer de la opción sola.
   */
  subtotal: number;
  datos: Datos;
  onCambio: (campo: Campo, valor: string) => void;
  puedePagar: boolean;
  /** Se llama solo cuando el formulario está completo. Crea el pedido. */
  onConfirmar: () => void;
  /** True mientras el pedido se está creando: bloquea el botón. */
  enviando: boolean;
  /** Mensaje del servidor si la creación falló. */
  errorDelServidor?: string;
  aceptoTerminos: boolean;
  onAceptarTerminos: (valor: boolean) => void;
};

/**
 * Formulario del checkout.
 *
 * Se valida **al salir del campo**, no mientras se escribe: marcar en rojo un mail a
 * medio tipear es decirle a alguien que se equivocó cuando todavía no terminó.
 *
 * Al confirmar se crea el pedido en estado PENDIENTE, sin tocar el stock. El pago con
 * Mercado Pago llega en T17; por ahora se coordina a mano.
 */
export function CheckoutForm({
  opciones,
  subtotal,
  datos,
  onCambio,
  puedePagar,
  onConfirmar,
  enviando,
  errorDelServidor,
  aceptoTerminos,
  onAceptarTerminos,
}: CheckoutFormProps) {
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);

  /*
   * Un retiro en persona no tiene a dónde mandarse, así que no se piden esos campos.
   *
   * Mientras no haya nada elegido se piden igual: es el estado inicial cuando hay dos
   * opciones, y esconder medio formulario hasta que alguien marque algo haría parecer que
   * el checkout está incompleto.
   */
  const elegida = opcionPorId(opciones, datos.envio || null);
  const pideDireccion = elegida?.tipo !== "RETIRO";

  function alSalir(campo: Campo) {
    setErrores((previos) => ({ ...previos, [campo]: validar(campo, datos) }));
  }

  function cambiar(campo: Campo, valor: string) {
    onCambio(campo, valor);
    // Si el campo ya estaba marcado, se limpia apenas queda bien: mantener el error
    // mientras alguien lo está arreglando es ruido.
    setErrores((previos) =>
      previos[campo]
        ? { ...previos, [campo]: validar(campo, { ...datos, [campo]: valor }) }
        : previos,
    );
  }

  function alEnviar(evento: React.FormEvent) {
    evento.preventDefault();
    // Un doble toque no puede crear dos pedidos.
    if (enviando) return;

    const nuevos: Partial<Record<Campo, string>> = {};
    const pedidos = obligatorios(pideDireccion);
    for (const campo of pedidos) {
      const error = validar(campo, datos);
      if (error) nuevos[campo] = error;
    }
    setErrores(nuevos);

    const primero = pedidos.find((campo) => nuevos[campo]);
    if (primero) {
      // El foco va al primer campo con problema: si no, en mobile el mensaje queda
      // arriba y fuera de pantalla. Se busca por `name` y no por `aria-invalid`, porque
      // ese atributo lo pinta React recién en el render siguiente y acá todavía no está.
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${primero}"]`);
      el?.focus();
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    onConfirmar();
  }

  const campo = (c: Campo) => ({
    name: c,
    value: datos[c],
    error: errores[c],
    onBlur: () => alSalir(c),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      cambiar(c, e.target.value),
  });

  return (
    <form
      ref={formRef}
      onSubmit={alEnviar}
      noValidate
      className="lg:order-1 lg:max-w-[560px] lg:flex-1"
    >
      <fieldset>
        <legend className="text-label uppercase">Contacto</legend>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row">
          <Field
            label="Email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tunombre@mail.com"
            className="flex-1"
            {...campo("email")}
          />
          <Field
            label="Teléfono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="099 123 456"
            ayuda="Solo para coordinar la entrega."
            className="flex-1"
            {...campo("telefono")}
          />
        </div>
      </fieldset>

      <fieldset className="mt-12">
        <legend className="text-label uppercase">Forma de entrega</legend>
        <div className="mt-6 flex flex-col gap-4">
          {opciones.map((opcion) => {
            const marcada = datos.envio === opcion.id;
            // Lo que se va a cobrar por esta opción con este subtotal, no el precio de
            // lista: desde `ENVIO_GRATIS_DESDE` el envío a domicilio pasa a ser gratis.
            const costo = costoDeEntrega(opcion, subtotal);
            return (
              <div key={opcion.id}>
                <label
                  // El radio real está oculto para el ojo pero sigue en el foco. Sin esto
                  // su anillo no se vería (mide 1px recortado), así que el anillo lo dibuja
                  // la caja visible cuando el input de adentro tiene el foco.
                  className={`flex h-16 cursor-pointer items-center gap-4 border px-5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-current ${
                    elegida
                      ? "border-ink bg-ink text-cream"
                      : errores.envio
                        ? "border-ink"
                        : "border-ink/50 hover:border-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name="envio"
                    value={opcion.id}
                    checked={marcada}
                    onChange={() => cambiar("envio", opcion.id)}
                    className="sr-only"
                  />
                  {/* Cuadrado, no círculo: el sistema no tiene radios. */}
                  <span
                    aria-hidden
                    className={`flex h-5 w-5 shrink-0 items-center justify-center border ${
                      marcada ? "border-cream" : "border-current"
                    }`}
                  >
                    {marcada ? <span className="h-2.5 w-2.5 bg-cream" /> : null}
                  </span>
                  <span className="text-label uppercase">{opcion.nombre}</span>
                  <span className={`text-label ml-auto uppercase ${marcada ? "" : "opacity-60"}`}>
                    {/* El costo sale de `costoDeEntrega()` y no de `opcion.costo`: con el
                        envío gratis por monto, el precio de la opción depende del
                        subtotal, y mostrar el de la opción sería prometer un cobro que no
                        es el que se hace. */}
                    {costo === null
                      ? opcion.notaDeCosto
                      : costo === 0
                        ? "Gratis"
                        : formatPrice(costo)}
                  </span>
                </label>

                {/* Dónde y cómo se retira. Debajo de la opción y no en un tooltip: es
                    información que hace falta para elegir, no un detalle. */}
                {opcion.indicaciones ? (
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed opacity-60">
                    {opcion.indicaciones}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Cuánto falta para que el envío salga gratis. Va acá, al lado de las opciones,
            que es donde la persona está mirando el costo y donde el dato le sirve para
            decidir. Con el retiro elegido no corresponde. */}
        {faltaParaEnvioGratis(subtotal) > 0 && pideDireccion ? (
          <p className="text-label mt-4 uppercase">
            Te faltan {formatPrice(faltaParaEnvioGratis(subtotal))} para envío gratis
          </p>
        ) : null}

        {errores.envio ? (
          <p className="text-label mt-3 uppercase">— {errores.envio}</p>
        ) : pideDireccion ? (
          // La nota habla de envíos: con el retiro elegido no viene al caso.
          <p className="text-label mt-4 uppercase opacity-60">{NOTA_DE_ENVIO}</p>
        ) : null}
      </fieldset>

      <fieldset className="mt-12">
        <legend className="text-label uppercase">
          {pideDireccion ? "Datos de envío" : "A nombre de quién"}
        </legend>
        <div className="mt-6 flex flex-col gap-6">
          <Field
            label="Nombre y apellido"
            autoComplete="name"
            placeholder="Juan Pérez"
            {...campo("nombre")}
          />

          {/* La dirección solo si hay que mandar algo a algún lado. */}
          {!pideDireccion ? null : (
            <>
              <div className="flex flex-col gap-6 sm:flex-row">
                <SelectField
                  label="Departamento"
                  autoComplete="address-level1"
                  className="flex-1"
                  {...campo("departamento")}
                >
                  <option value="">Elegí uno</option>
                  {DEPARTAMENTOS.map((departamento) => (
                    <option key={departamento} value={departamento}>
                      {departamento}
                    </option>
                  ))}
                </SelectField>

                <Field
                  label="Localidad o barrio"
                  autoComplete="address-level2"
                  placeholder="Cordón"
                  className="flex-1"
                  {...campo("localidad")}
                />
              </div>

              <Field
                label="Dirección"
                autoComplete="street-address"
                placeholder="Calle, número"
                {...campo("direccion")}
              />

              <Field
                label="Apto, piso o referencias"
                opcional
                autoComplete="address-line2"
                {...campo("referencias")}
              />
            </>
          )}
        </div>
      </fieldset>

      <div className="mt-12">
        {/*
          La casilla va **antes** del botón: lo que se acepta se lee antes de aceptarlo.

          Los links abren en otra pestaña y por eso son `<a>` y no `<Link>`: quien los toca
          está con el formulario a medio llenar, y navegar en la misma pestaña se lo
          llevaría puesto.
        */}
        <label className="flex max-w-[52ch] cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="terminos"
            checked={aceptoTerminos}
            onChange={(evento) => {
              onAceptarTerminos(evento.target.checked);
              /*
               * El error se limpia acá y no en `cambiar()`.
               *
               * La casilla no vive en `datos` del formulario sino arriba, así que su
               * `onChange` no pasa por la limpieza que tienen los campos de texto: sin
               * esto el "marcá la casilla" quedaba puesto después de marcarla.
               */
              setErrores((previos) => ({ ...previos, terminos: undefined }));
            }}
            aria-invalid={errores.terminos ? true : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-ink"
          />
          <span className="text-base leading-relaxed">
            Acepto los{" "}
            <a
              href="/terminos"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4"
            >
              términos y condiciones
            </a>{" "}
            y la{" "}
            <a
              href="/privacidad"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4"
            >
              política de privacidad
            </a>
            .
          </span>
        </label>

        {errores.terminos ? (
          <p role="alert" className="text-label mt-3 uppercase">
            — {errores.terminos}
          </p>
        ) : null}

        {/*
          Dice adónde lleva, no qué hace el sistema: este botón no cobra, abre Mercado Pago.
          El texto de espera es "Abriendo Mercado Pago…" porque lo que sigue es irse del
          sitio, y conviene que eso no sorprenda.

          No se deshabilita si falta marcar la casilla: un botón apagado no explica por qué
          (ver DESIGN.md). Se toca, y el error aparece al lado de la casilla.
        */}
        <button
          type="submit"
          disabled={!puedePagar || enviando}
          aria-busy={enviando}
          className={`${BOTON_LLENO} mt-8 bg-ink text-cream hover:opacity-88 ${
            !puedePagar || enviando ? "cursor-not-allowed opacity-40" : ""
          }`}
        >
          {enviando ? "Abriendo Mercado Pago…" : "Pagar con Mercado Pago"}
        </button>

        {errorDelServidor ? (
          <p role="alert" className="text-label mt-4 uppercase">
            — {errorDelServidor}
          </p>
        ) : null}

        <p className="mt-6 max-w-[52ch] text-base leading-relaxed opacity-60">
          Te llevamos a Mercado Pago. Te guardamos la prenda {MINUTOS_DE_RESERVA} minutos para que
          termines de pagar; el pedido queda tomado cuando el pago se aprueba.
        </p>
      </div>
    </form>
  );
}
