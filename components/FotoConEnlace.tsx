import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Foto del lookbook que lleva a otra página. Al pasar el mouse se oscurece y aparece el
 * rótulo con su ícono, en blanco. En pantallas táctiles (sin hover) el rótulo queda
 * siempre a la vista sobre un degradado abajo, porque ahí no hay "pasar por encima".
 */
export function FotoConEnlace({
  src,
  alt,
  href,
  rotulo,
  icono,
  className = "",
}: {
  src: string;
  alt: string;
  href: string;
  rotulo: string;
  icono: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`foto-enlace relative block overflow-hidden bg-cream/5 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 860px) 31vw, 100vw"
        className="object-cover transition-transform duration-500 ease-out"
      />
      <span aria-hidden className="foto-enlace-capa absolute inset-0" />
      <span className="foto-enlace-rotulo absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white">
        <span className="w-10">{icono}</span>
        <span className="text-cta uppercase">{rotulo}</span>
      </span>
    </Link>
  );
}
