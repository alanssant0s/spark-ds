import { cn } from "@ds/lib/cn";

/** Gradientes das capas de exemplo, por tokens. A fotografia original não é usada. */
const PHOTO_PALETTES = [
  "from-ds-primary/60 to-ds-secondary/50",
  "from-ds-info/60 to-ds-success/50",
  "from-ds-warning/50 to-ds-danger/50",
  "from-ds-secondary/60 to-ds-info/50",
  "from-ds-success/60 to-ds-primary/50",
  "from-ds-danger/50 to-ds-secondary/50",
] as const;

const SKY_CLASS = "bg-linear-to-br";

export type PhotoPlaceholderProps = {
  /** Escolhe o gradiente de forma determinística. */
  seed: number;
  className?: string;
};

/** Capa de exemplo: céu em gradiente, sol e montanhas em SVG inline. */
export function PhotoPlaceholder({ seed, className }: PhotoPlaceholderProps) {
  const palette = PHOTO_PALETTES[Math.abs(seed) % PHOTO_PALETTES.length];
  return (
    <div role="img" aria-label="Imagem de exemplo" className={cn("relative overflow-hidden", SKY_CLASS, palette, className)}>
      <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden>
        <circle cx="88" cy="22" r="9" className="fill-ds-canvas/70" />
        <path d="M0 80 L0 52 L26 28 L48 50 L64 36 L92 62 L120 44 L120 80 Z" className="fill-ds-canvas/35" />
        <path d="M0 80 L0 64 L20 50 L40 66 L70 46 L100 70 L120 58 L120 80 Z" className="fill-ds-canvas/55" />
      </svg>
    </div>
  );
}

export type PersonPlaceholderProps = {
  seed: number;
  /** Classes de tamanho e forma (`size-8 rounded-full`). */
  className?: string;
};

/** Avatar de exemplo: fundo em gradiente com silhueta, no lugar da foto de usuário. */
export function PersonPlaceholder({ seed, className }: PersonPlaceholderProps) {
  const palette = PHOTO_PALETTES[Math.abs(seed) % PHOTO_PALETTES.length];
  return (
    <div role="img" aria-label="Avatar de exemplo" className={cn("relative overflow-hidden", SKY_CLASS, palette, className)}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 size-full" aria-hidden>
        <circle cx="20" cy="15" r="7" className="fill-ds-canvas/80" />
        <path d="M5 40 C5 28 12 24 20 24 C28 24 35 28 35 40 Z" className="fill-ds-canvas/80" />
      </svg>
    </div>
  );
}
