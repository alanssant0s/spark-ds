import { cn } from "@ds/lib/cn";

/** Ilustração vetorial local (sem imagem externa) que faz o papel da foto do cartão; `flat` = bloco de cor. */
export function PlaceholderArt({ className, flat = false }: { className?: string; flat?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 10"
      role="img"
      aria-label="Mountain illustration"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block w-full aspect-[16/10]", className)}
    >
      <rect width="16" height="10" className={flat ? "fill-ds-success" : "fill-ds-info/40"} />
      {flat ? null : (
        <>
          <polygon points="0,10 4,3 7,7 10,2 16,10" className="fill-ds-ink-muted-80" />
          <polygon points="0,10 3,6 6,10" className="fill-ds-ink-muted-48" />
          <polygon points="9,10 12,5 16,10" className="fill-ds-surface-tile-3" />
        </>
      )}
    </svg>
  );
}
