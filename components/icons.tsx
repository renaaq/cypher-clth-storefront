// Iconos del nav, dibujados a trazo fino como en design/01-intro.png. Heredan el color
// del texto y el tamaño del contenedor, así sirven sobre ink y sobre hueso.
type IconProps = { className?: string };

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M3 8h18M3 15h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M5 5l14 14M19 5L5 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M6 8h12l1 12H5L6 8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 8V6.5a3 3 0 016 0V8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M20 12H5m0 0l6-6m-6 6l6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** La de la izquierda, espejada. Misma grilla y mismo trazo. */
export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M4 12h15m0 0l-6-6m6 6l-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

/** El +/− de los acordeones: el mismo trazo, con la barra vertical de más o de menos. */
export function PlusMinusIcon({ className, open }: IconProps & { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      {open ? null : (
        <path d="M12 4v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      )}
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 4v15m0 0l-5-5m5 5l5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CarpetaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M3 6.5h6.2l1.8 2H21v10.5H3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <path d="M3 10.5h18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Tocadiscos: el disco (`.disco`) gira con CSS cuando el enlace se activa. */
export function TocadiscosIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <rect x="2" y="4" width="28" height="24" stroke="currentColor" strokeWidth="1.3" />
      <g className="disco">
        <circle cx="14" cy="16" r="9" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="14" cy="16" r="6" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
        <circle cx="14" cy="16" r="1.6" fill="currentColor" />
        <path d="M14 7.6v3.2" stroke="currentColor" strokeWidth="1.3" />
      </g>
      <path
        d="M26 7.5v10.5l-4.5 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      <circle cx="26" cy="7.5" r="1.4" fill="currentColor" />
    </svg>
  );
}
