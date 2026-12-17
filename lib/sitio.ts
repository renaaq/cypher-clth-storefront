/**
 * La URL pública del sitio, cuando se puede saber sin mirar la request.
 *
 * Hace falta en dos lugares que necesitan direcciones absolutas: los links de los mails y
 * las vueltas de Mercado Pago. Devuelve `null` si no está configurada, para que quien la
 * use decida el respaldo: el checkout puede deducirla de los encabezados de la request, y
 * un mail que sale de un cron o de un script no tiene request de dónde deducir nada.
 */
export function urlDelSitio(): string | null {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return null;
}

/**
 * ¿Es una URL que Mercado Pago puede alcanzar desde afuera?
 *
 * Mercado Pago rechaza la preferencia si la `notification_url` no es https pública, y con
 * `auto_return` exige lo mismo de las `back_urls`. En local eso hace que el botón de pagar
 * falle antes de llegar a Mercado Pago, cuando lo que se quiere probar es justamente la ida
 * y la vuelta.
 *
 * Pide https y descarta lo que solo existe dentro de esta máquina o de esta red. Un túnel
 * (`ngrok http 3000`) sí pasa, que es la forma de probar el webhook de verdad en local.
 */
export function esUrlPublica(url: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }

  if (parsed.protocol !== "https:") return false;

  const host = parsed.hostname.toLowerCase();
  if (host === "localhost" || host === "::1" || host.endsWith(".local")) return false;
  if (host.endsWith(".localhost")) return false;

  // Rangos privados de IPv4: existen, responden, y no desde internet.
  if (/^127\./.test(host)) return false;
  if (/^10\./.test(host)) return false;
  if (/^192\.168\./.test(host)) return false;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false;

  return true;
}
