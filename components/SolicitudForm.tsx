"use client";

import { useRef, useState, useTransition } from "react";

import { Field, SelectField } from "@/components/Field";
import { esMailValido } from "@/lib/contacto";
import { esNumeroDePedido } from "@/lib/pedidos";
import { enviarSolicitud } from "@/lib/actions/solicitudes";
import { LARGO_MAXIMO_DEL_MENSAJE, MOTIVOS } from "@/lib/solicitudes";

type Campo = "numero" | "email" | "motivo" | "mensaje";

const VACIOS: Record<Campo, string> = { numero: "", email: "", motivo: "", mensaje: "" };

const BOTON_LLENO =
  "flex h-14 w-full items-center justify-center text-cta uppercase transition-opacity";

/**
 * Validación de un campo, con los mensajes en la voz del sitio.
 *
 * Valida la **forma**, nunca si el pedido existe: eso lo decide el servidor y no lo
 * cuenta. Un número bien formado que no corresponde a ninguna compra pasa esta validación
 * sin problema, y tiene que ser así.
 */
function validar(campo: Campo, datos: Record<Campo, string>): string | undefined {
  const valor = datos[campo].trim();

  switch (campo) {
    case "numero":
      if (!valor) return "Poné el número de pedido que te llegó por mail.";
      if (!esNumeroDePedido(valor.toUpperCase()))
        return "El número va como CYPH-7F3K2-NPQRS, tal como figura en tu comprobante.";
      return undefined;
    case "email":
      if (!valor) return "Necesitamos el mail con el que hiciste la compra.";
      if (!esMailValido(valor)) return "Ese mail no parece completo. Revisalo.";
      return undefined;
    case "motivo":
      if (!valor) return "Elegí un motivo.";
      return undefined;
    case "mensaje":
      if (!valor) return "Contanos qué pasó.";
      if (valor.length > LARGO_MAXIMO_DEL_MENSAJE)
        return `El mensaje es muy largo. Máximo ${LARGO_MAXIMO_DEL_MENSAJE} caracteres.`;
      return undefined;
  }
}

const CAMPOS: Campo[] = ["numero", "email", "motivo", "mensaje"];

/**
 * Formulario de solicitud de cambio o reclamo.
 *
 * Mismo sistema que el checkout: etiqueta siempre visible, caja de 52px con borde al 50%,
 * radio 0, texto de 16px para que iOS no haga zoom, validación al salir del campo y no
 * mientras se escribe.
 */
export function SolicitudForm() {
  const [datos, setDatos] = useState<Record<Campo, string>>(VACIOS);
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const [enviada, setEnviada] = useState(false);
  const [errorDelServidor, setErrorDelServidor] = useState<string>();
  const [enviando, empezar] = useTransition();
  const enviandoRef = useRef(false);

  function cambiar(campo: Campo, valor: string) {
    setDatos((previos) => ({ ...previos, [campo]: valor }));
    setErrores((previos) => ({ ...previos, [campo]: undefined }));
    setErrorDelServidor(undefined);
  }

  function alSalir(campo: Campo) {
    setErrores((previos) => ({ ...previos, [campo]: validar(campo, datos) }));
  }

  function confirmar(evento: React.FormEvent) {
    evento.preventDefault();
    if (enviandoRef.current) return;

    const nuevos: Partial<Record<Campo, string>> = {};
    for (const campo of CAMPOS) nuevos[campo] = validar(campo, datos);
    setErrores(nuevos);
    if (CAMPOS.some((campo) => nuevos[campo])) return;

    enviandoRef.current = true;
    setErrorDelServidor(undefined);
    empezar(async () => {
      const resultado = await enviarSolicitud({
        numero: datos.numero.trim().toUpperCase(),
        email: datos.email.trim(),
        motivo: datos.motivo,
        mensaje: datos.mensaje.trim(),
      });
      enviandoRef.current = false;

      if (resultado.ok) {
        setEnviada(true);
        return;
      }
      setErrorDelServidor(
        resultado.motivo === "frenado"
          ? "Recibimos varias solicitudes desde acá hace un rato. Probá de nuevo en unos minutos."
          : "Revisá los datos del formulario: alguno quedó incompleto.",
      );
    });
  }

  /*
   * El acuse de recibo no afirma que el pedido exista.
   *
   * Es la misma pantalla coincidan o no los datos, porque el servidor responde lo mismo en
   * los dos casos. Por eso dice "si los datos coinciden": es honesto con quien se equivocó
   * de número y no le confirma a nadie que un número ajeno sea real.
   */
  if (enviada) {
    return (
      <div className="mt-12 max-w-[52ch]">
        <p className="text-product uppercase">Recibimos tu solicitud</p>
        <p className="mt-4 text-base leading-relaxed">
          Si los datos coinciden con una compra, te llega un mail de confirmación y te respondemos
          ahí mismo. Revisá también la carpeta de spam.
        </p>
        <p className="mt-4 text-base leading-relaxed opacity-60">
          Si no te llega nada en un rato, puede que el número o el mail no sean los de la compra.
          Escribinos a{" "}
          <a href="mailto:pedidos@ejemplo.com" className="border-b border-ink/50 hover:border-ink">
            pedidos@ejemplo.com
          </a>{" "}
          y lo vemos.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={confirmar} noValidate className="mt-12 max-w-[52ch]">
      <div className="flex flex-col gap-6">
        <Field
          label="Número de pedido"
          name="numero"
          value={datos.numero}
          onChange={(e) => cambiar("numero", e.target.value)}
          onBlur={() => alSalir("numero")}
          error={errores.numero}
          ayuda="Está en el comprobante que te llegó por mail."
          autoComplete="off"
          spellCheck={false}
        />

        <Field
          label="Mail de la compra"
          name="email"
          type="email"
          inputMode="email"
          value={datos.email}
          onChange={(e) => cambiar("email", e.target.value)}
          onBlur={() => alSalir("email")}
          error={errores.email}
          ayuda="El mismo con el que hiciste el pedido."
          autoComplete="email"
        />

        <SelectField
          label="Motivo"
          name="motivo"
          value={datos.motivo}
          onChange={(e) => cambiar("motivo", e.target.value)}
          onBlur={() => alSalir("motivo")}
          error={errores.motivo}
        >
          <option value="">Elegí un motivo</option>
          {MOTIVOS.map((m) => (
            <option key={m.valor} value={m.valor}>
              {m.enElFormulario}
            </option>
          ))}
        </SelectField>

        <div className="flex flex-col gap-2">
          <label htmlFor="mensaje" className="text-label uppercase opacity-60">
            Contanos qué pasó
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={6}
            maxLength={LARGO_MAXIMO_DEL_MENSAJE}
            value={datos.mensaje}
            onChange={(e) => cambiar("mensaje", e.target.value)}
            onBlur={() => alSalir("mensaje")}
            aria-invalid={errores.mensaje ? true : undefined}
            className={`w-full border bg-transparent p-4 text-base text-ink ${
              errores.mensaje ? "border-ink" : "border-ink/50"
            } placeholder:text-ink/40`}
            placeholder="Qué pasó, con qué prenda y qué te gustaría que hagamos."
          />
          {errores.mensaje ? (
            <p className="text-label uppercase">— {errores.mensaje}</p>
          ) : (
            <p className="text-label uppercase opacity-60">
              {datos.mensaje.length} / {LARGO_MAXIMO_DEL_MENSAJE}
            </p>
          )}
        </div>
      </div>

      {errorDelServidor ? (
        <p className="text-label mt-8 max-w-[52ch] uppercase">— {errorDelServidor}</p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className={`${BOTON_LLENO} mt-10 bg-ink text-cream hover:opacity-88 ${
          enviando ? "cursor-not-allowed opacity-40" : ""
        }`}
      >
        {enviando ? "Enviando…" : "Enviar la solicitud"}
      </button>
    </form>
  );
}
