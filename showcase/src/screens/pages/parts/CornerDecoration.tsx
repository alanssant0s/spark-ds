import { cn } from "@ds";

export type CornerDecorationProps = {
  className?: string;
};

/**
 * Ornamento do canto superior direito (substitui `auth-card-bg.svg` do Spark):
 * cápsulas diagonais nas cores do DS, com baixa opacidade.
 */
export function CornerDecoration({ className }: CornerDecorationProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      fill="none"
      className={cn("pointer-events-none absolute end-0 top-0 text-ds-primary", className)}
    >
      <g opacity="0.18" stroke="currentColor" strokeWidth="14" strokeLinecap="round">
        <path d="M120 -10 L170 40" className="text-ds-primary" />
        <path d="M150 -30 L210 30" className="text-ds-secondary" />
        <path d="M90 20 L150 80" className="text-ds-info" />
        <path d="M170 60 L200 90" className="text-ds-danger" />
        <path d="M130 70 L170 110" className="text-ds-secondary" />
      </g>
      <circle cx="175" cy="125" r="9" fill="currentColor" opacity="0.16" className="text-ds-info" />
    </svg>
  );
}
