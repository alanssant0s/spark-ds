import { cn } from "@ds/lib/cn";
import { toneBorderColor, type Tone } from "./tones";

export type RingSpinnerProps = {
  tone?: Tone;
  /** Tailwind de tamanho (`size-8`). */
  size?: string;
  /** Tailwind de espessura (`border-3`). */
  border?: string;
  /** Cor da borda para fundos coloridos (botão primário). */
  onPrimary?: boolean;
  className?: string;
};

/** Anel girando (`border-t-transparent`). Mais flexível que o `Spinner` do DS (3 tamanhos fixos). */
export function RingSpinner({
  tone = "dark",
  size = "size-8",
  border = "border-3",
  onPrimary = false,
  className,
}: RingSpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block animate-spin rounded-ds-full border-t-transparent",
        size,
        border,
        onPrimary ? "border-ds-on-primary" : toneBorderColor[tone],
        className,
      )}
    />
  );
}

export type GrowSpinnerProps = {
  /** Classe de fundo (`bg-ds-primary`). */
  color?: string;
  size?: string;
  className?: string;
};

/** Bolinha que cresce e some (animação `.ui2-grow`; o DS só tem o anel). */
export function GrowSpinner({ color = "bg-ds-surface-tile-3", size = "size-8", className }: GrowSpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn("ui2-grow inline-block rounded-ds-full", color, size, className)}
    />
  );
}
