/**
 * Los datos de contacto que se muestran en /contacto. Un solo lugar para cambiarlos.
 *
 * En este repositorio público van datos de ejemplo: los reales están en la tienda.
 * `correoMarca` en `null` esconde esa fila. El celular va como se lee (`celular`) y como
 * lo pide WhatsApp (`celularWhatsApp`: código de país sin el 0 inicial).
 */
export const DATOS_DE_CONTACTO = {
  correoMarca: "hola@ejemplo.com" as string | null,
  instagram: "@cypher.clth_",
  instagramUrl: "https://www.instagram.com/cypher.clth_/",
  nombreResponsable: "Atención al cliente",
  celular: "099 000 000",
  celularWhatsApp: "59899000000",
  correoResponsable: "pedidos@ejemplo.com",
};
