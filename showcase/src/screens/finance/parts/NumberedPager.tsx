import { cn } from "@ds";

export type NumberedPagerProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

const BUTTON_CLASS =
  "inline-flex size-8.75 cursor-pointer items-center justify-center rounded-full border font-ds-text text-ds-caption font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-40";

/** Paginação redonda do Paces (« 1 2 3 » ). */
export function NumberedPager({ page, pageCount, onPageChange }: NumberedPagerProps) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5">
      <button type="button" aria-label="Previous" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={cn(BUTTON_CLASS, "border-ds-hairline bg-ds-canvas text-ds-ink hover:text-ds-primary")}>
        «
      </button>
      {pages.map((value) => (
        <button
          key={value}
          type="button"
          aria-current={value === page ? "page" : undefined}
          onClick={() => onPageChange(value)}
          className={cn(
            BUTTON_CLASS,
            value === page ? "border-ds-primary bg-ds-primary text-ds-on-primary" : "border-ds-hairline bg-ds-canvas text-ds-ink hover:text-ds-primary",
          )}
        >
          {value}
        </button>
      ))}
      <button type="button" aria-label="Next" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} className={cn(BUTTON_CLASS, "border-ds-hairline bg-ds-canvas text-ds-ink hover:text-ds-primary")}>
        »
      </button>
    </nav>
  );
}
