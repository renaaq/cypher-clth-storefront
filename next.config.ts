import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Dónde se escribe el build.
   *
   * Por defecto `.next`, que es la misma carpeta que usa `next dev`: un `next build`
   * corriendo al lado de un servidor de desarrollo le pisa los archivos y lo deja
   * sirviendo cosas a medias. Con `NEXT_DIST_DIR=.next-build npm run build` cada uno
   * escribe en la suya y se pueden tener los dos a la vez.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  /*
   * Los slugs viejos de las dos camperas.
   *
   * Al pasar a "Campera Cropeada Cypher" el slug cambió, y los anteriores ya circularon:
   * están en el comprobante de quien compró, en los links de los mails y en lo que alguien
   * haya compartido. Un 404 ahí es una venta perdida y un link roto para siempre.
   *
   * Va `statusCode: 301` y no `permanent: true`: lo segundo parece lo mismo pero emite un
   * **308**. Para una página de producto que solo se pide con GET los dos sirven igual y
   * los buscadores los tratan igual, pero 301 es el que está pedido y el que todo el mundo
   * reconoce de una. Lo que importa en los dos casos es que la mudanza es definitiva: el
   * slug viejo no vuelve.
   *
   * Van acá y no en la base porque son dos casos puntuales y conocidos. El día que
   * cambiar un slug sea algo que la marca hace sola desde el panel, esto tiene que pasar a
   * ser una tabla de redirecciones; mientras tanto, una tabla sería más maquinaria que
   * problema.
   */
  /*
   * Cabeceras de seguridad para todo el sitio.
   *
   * - Nadie puede mostrar el sitio (ni el panel) adentro de otra página: evita que alguien
   *   lo esconda en un marco invisible y engañe a quien lo usa para que toque botones.
   * - El navegador no adivina tipos de archivo, no manda la dirección completa a otros
   *   sitios y no da acceso a cámara, micrófono ni ubicación.
   * - Siempre por HTTPS (HSTS).
   * - La CSP es la mínima que no rompe nada: sin marcos, sin plugins, sin cambiar la base
   *   de las URLs y formularios solo hacia el propio sitio. No limita los scripts: eso
   *   pide nonces en cada página y se deja para cuando haga falta.
   */
  // No anunciar con qué está hecho el sitio (la cabecera X-Powered-By: Next.js).
  poweredByHeader: false,

  async headers() {
    const seguridad = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
      },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
      {
        key: "Content-Security-Policy",
        value:
          "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
      },
    ];
    return [{ source: "/:path*", headers: seguridad }];
  },

  async redirects() {
    return [
      { source: "/coleccion", destination: "/colecciones", permanent: true },
      { source: "/lookbook", destination: "/colecciones", permanent: true },
      {
        source: "/producto/campera-cypher-rosa",
        destination: "/producto/campera-cropeada-cypher-rosa",
        statusCode: 301,
      },
      {
        source: "/producto/campera-cypher-roja",
        destination: "/producto/campera-cropeada-cypher-roja",
        statusCode: 301,
      },
    ];
  },

  images: {
    // Next 16 solo sirve las calidades declaradas acá: cualquier otra da 400 y la imagen
    // no carga (en dev sí anda, así que solo se ve en producción). 40 es para lo que va
    // desenfocado —el fondo de Last Drop y la copia borrosa del hero—, 75 es el default
    // del resto, y 85 es la foto del hero, que desde la tanda 3 va nítida y es lo primero
    // que se ve del sitio.
    qualities: [40, 75, 85, 92],
  },
};

export default nextConfig;
