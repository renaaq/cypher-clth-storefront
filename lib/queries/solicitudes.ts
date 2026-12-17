export type DatosDeSolicitud = {
  numero: string;
  email: string;
  motivo: string;
  mensaje: string;
};

export type ResultadoDeSolicitud =
  /**
   * Se recibió. En producción **no dice si se creó algo**: es la misma respuesta cuando los
   * datos no coinciden con ningún pedido, para que el formulario no sirva para averiguar
   * qué números de pedido existen.
   */
  | { ok: true }
  /** Lo que sí se puede decir sin revelar nada: el formulario está mal completado. */
  | { ok: false; motivo: "datos-incompletos" | "frenado" };
