/** Lo que el checkout manda al servidor: ids y cantidades, nunca precios. */
export type LineaPedida = { variantId: string; cantidad: number };

export type DatosDeEntrega = {
  email: string;
  telefono: string;
  nombre: string;
  /** Vacíos en un retiro en persona: no hay a dónde mandar nada. */
  departamento?: string;
  localidad?: string;
  direccion?: string;
  referencias?: string;
};
