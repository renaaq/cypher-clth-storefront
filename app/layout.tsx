import type { Metadata } from "next";
import { Archivo } from "next/font/google";

import { CartPanel } from "@/components/CartPanel";
import { CartProvider } from "@/components/CartProvider";

import "./globals.css";

// Archivo es la única familia del sitio (ver DESIGN.md).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CYPHER CLTH",
  description: "Streetwear uruguayo. Envíos a todo el país.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-UY" className={`${archivo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* Un solo carrito para todo el sitio: el panel se monta acá y cualquier página
            lo abre por contexto, sin volver a montarlo. */}
        <CartProvider>
          {children}
          <CartPanel />
        </CartProvider>
      </body>
    </html>
  );
}
