import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";

export type NumberedPagerProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** `compact` = `‹ 1 2 ›` (rodapé de tabela); `rounded` = `« 1 2 »` circular (grades de cartões). */
  variant?: "compact" | "rounded";
  className?: string;
};

const PAGE_BUTTON =
  "inline-flex cursor-pointer items-center justify-center border font-ds-text text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-40";

/** Paginação numerada do Paces. Substitui o `pager` do DS, que só mostra a página atual. */
export function NumberedPager({ page, totalPages, onPageChange, variant = "compact", className }: NumberedPagerProps) {
  const shape = variant === "rounded" ? "size-9.25 rounded-ds-full font-medium" : "size-7.5 rounded-ds-xs border-transparent";
  const idle =
    variant === "rounded"
      ? "border-ds-hairline bg-ds-canvas text-ds-ink hover:bg-ds-surface-pearl hover:text-ds-primary"
      : "bg-transparent text-ds-ink hover:bg-ds-surface-pearl hover:text-ds-primary";
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-1.5", className)}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(PAGE_BUTTON, shape, idle)}
      >
        {variant === "rounded" ? "«" : <Icon name="tabler:chevron-left" className="size-4" />}
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onPageChange(number)}
          className={cn(
            PAGE_BUTTON,
            shape,
            number === page ? "border-transparent bg-ds-primary text-white" : idle,
          )}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(PAGE_BUTTON, shape, idle)}
      >
        {variant === "rounded" ? "»" : <Icon name="tabler:chevron-right" className="size-4" />}
      </button>
    </nav>
  );
}
