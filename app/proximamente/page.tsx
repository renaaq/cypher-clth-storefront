import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "CYPHER CLTH — En mantenimiento",
  description: "La tienda de CYPHER CLTH abre pronto.",
  // El cartel es temporal: que no quede indexado y después compita con la tienda.
  robots: { index: false, follow: false },
};

export default function ProximamentePage() {
  return (
    <main className="flex h-[100dvh] w-full flex-col items-center justify-center gap-10 bg-ink px-6 text-cream">
      <Image
        src="/brand/cypher-proximamente.webp"
        alt="Emblema de CYPHER CLTH en rosa sobre fondo negro"
        width={1000}
        height={972}
        priority
        sizes="(min-width: 560px) 520px, 90vw"
        // La imagen viene con fondo negro puro y el cartel es --ink (#0b0b0f): sin esto
        // se ve el recuadro recortado contra el fondo. Con screen, el negro da
        // exactamente el fondo y el emblema queda igual (el ink es tan oscuro que lo
        // aclara menos de un 5%).
        className="h-auto w-full max-w-[520px] mix-blend-screen"
      />

      <div className="flex flex-col items-center gap-4">
        <p className="text-cta uppercase">En mantenimiento</p>

        <a
          href="https://instagram.com/cypher.clth_"
          target="_blank"
          rel="noopener noreferrer"
          className="text-label flex h-11 items-center uppercase opacity-70 transition-opacity hover:opacity-100"
        >
          @cypher.clth_
        </a>
      </div>
    </main>
  );
}
