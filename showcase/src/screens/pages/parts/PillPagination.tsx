import { cn } from "@ds";
import { Icon } from "@/components/Icon";

export type PillPaginationProps = {
  pages: readonly (number | "ellipsis")[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const BUTTON_CLASS =
  "inline-flex size-8.5 cursor-pointer items-center justify-center rounded-full border border-ds-hairline bg-ds-canvas text-ds-body font-medium text-ds-ink transition-colors hover:bg-ds-surface-pearl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";

/** Paginação em pílulas redondas (rodapé de resultados de busca). */
export function PillPagination({ pages, page, totalPages, onPageChange }: PillPaginationProps) {
  return (
    <nav className="mx-auto flex items-center justify-center gap-1.25" aria-label="Pagination">
      <button type="button" aria-label="Previous" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={BUTTON_CLASS}>
        <Icon name="tabler:chevron-left" />
      </button>
      {pages.map((item, index) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} aria-hidden className={cn(BUTTON_CLASS, "cursor-default")}>
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={cn(BUTTON_CLASS, item === page && "border-ds-primary bg-ds-primary text-ds-on-primary hover:bg-ds-primary")}
          >
            {item}
          </button>
        ),
      )}
      <button type="button" aria-label="Next" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className={BUTTON_CLASS}>
        <Icon name="tabler:chevron-right" />
      </button>
    </nav>
  );
}
