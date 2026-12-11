import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type TablePagerProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const BUTTON_BASE =
  "inline-flex size-7.5 items-center justify-center rounded-ds-xs border font-ds-text text-ds-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50";

/** Paginação do rodapé de tabelas do Paces: quadrados de 30px, raio 4px, seta + números. */
export function TablePager({ page, totalPages, onPageChange }: TablePagerProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label="Pagination" className="inline-flex items-center gap-1.5">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(BUTTON_BASE, "border-ds-hairline text-ds-ink hover:bg-ds-surface-pearl")}
      >
        <Icon name="tabler:chevron-left" className="size-4" />
      </button>
      {pages.map((value) => (
        <button
          key={value}
          type="button"
          aria-current={value === page ? "page" : undefined}
          onClick={() => onPageChange(value)}
          className={cn(
            BUTTON_BASE,
            value === page
              ? "border-ds-primary bg-ds-primary text-ds-on-primary"
              : "border-ds-hairline text-ds-ink hover:bg-ds-surface-pearl",
          )}
        >
          {value}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(BUTTON_BASE, "border-ds-hairline text-ds-ink hover:bg-ds-surface-pearl")}
      >
        <Icon name="tabler:chevron-right" className="size-4" />
      </button>
    </nav>
  );
}
