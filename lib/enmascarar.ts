/**
 * Datos personales a medias, para la página pública del pedido (/pedido/[número]).
 *
 * Esa página se abre solo con el número del pedido. Los números nuevos son imposibles de
 * adivinar, pero los viejos son cortos: si alguien acierta uno, no tiene que ver el mail,
 * el teléfono ni la dirección de nadie. Quien compró reconoce sus datos igual.
 */

/** "Juan Pérez Gómez" → "Juan P." */
export function nombreAMedias(nombre: string): string {
  const [primero, segundo] = nombre.trim().split(/\s+/);
  if (!primero) return "";
  return segundo ? `${primero} ${segundo[0]!.toUpperCase()}.` : primero;
}

/** "juanperez@gmail.com" → "j•••@gmail.com" */
export function mailAMedias(mail: string): string {
  const [usuario, dominio] = mail.trim().split("@");
  if (!usuario || !dominio) return "•••";
  return `${usuario[0]}•••@${dominio}`;
}

/** "099 000 000" → "••• ••• 505" */
export function telefonoAMedias(telefono: string): string {
  const digitos = telefono.replace(/\D/g, "");
  return digitos.length >= 3 ? `••• ••• ${digitos.slice(-3)}` : "•••";
}
