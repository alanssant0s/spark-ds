import { cn } from "@ds/lib/cn";

/** Miniatura vetorial (substitui as fotos do Paces); o raio e o tamanho vêm de `className`. */
export function ArtTile({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 10"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Sample image"
      className={cn("block shrink-0 overflow-hidden bg-ds-info/40", className)}
    >
      <polygon points="0,10 4,3 7,7 10,2 16,10" className="fill-ds-ink-muted-80" />
      <polygon points="9,10 12,5 16,10" className="fill-ds-surface-tile-3" />
    </svg>
  );
}
