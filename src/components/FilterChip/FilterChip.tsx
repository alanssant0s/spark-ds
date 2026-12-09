import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { CloseGlyph } from "../../lib/icons";

export type FilterChipProps = {
  label: string;
  onRemove?: () => void;
  className?: string;
  icon?: ReactNode;
};

/** Removable summary chip for active list filters (Legis lenses pattern). */
export function FilterChip({
  label,
  onRemove,
  className,
  icon,
}: FilterChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 max-w-full items-center gap-1 rounded-ds-pill border border-ds-hairline bg-ds-surface-pearl pl-2.5 font-ds-text text-[12px] font-medium text-ds-ink",
        onRemove ? "pr-1" : "pr-2.5",
        className,
      )}
    >
      {icon ? <span className="shrink-0 text-ds-ink-muted-48">{icon}</span> : null}
      <span className="truncate">{label}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remover filtro ${label}`}
          onClick={onRemove}
          className="inline-flex size-5 shrink-0 items-center justify-center rounded-ds-full text-ds-ink-muted-48 transition-colors hover:bg-ds-canvas hover:text-ds-ink"
        >
          <CloseGlyph className="size-3" />
        </button>
      ) : null}
    </span>
  );
}
