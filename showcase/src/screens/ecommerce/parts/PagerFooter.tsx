import { Icon } from "@/components/Icon";

const MAX_LISTED_PAGES = 7;

export type PagerFooterProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Resumo à esquerda; omita para só mostrar o pager (ex.: grid de produtos). */
  summary?: { from: number; to: number; total: number; noun: string };
  className?: string;
};

const PAGE_BUTTON_CLASS =
  "inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-sm border border-solid border-ds-hairline bg-transparent p-0 font-ds-text text-ds-body text-ds-ink transition-colors hover:bg-ds-canvas-parchment disabled:cursor-not-allowed disabled:opacity-50";
const ACTIVE_BUTTON_CLASS = "border-ds-primary! bg-ds-primary! text-ds-on-primary";

/** Páginas exibidas: todas quando poucas; senão primeira, última e vizinhas da atual. */
function visiblePages(page: number, totalPages: number): number[] {
  if (totalPages <= MAX_LISTED_PAGES) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const wanted = new Set([1, totalPages, page - 1, page, page + 1]);
  return [...wanted].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
}

/** Rodapé de listagem do Paces: "Showing 1 to 8 of 10 products" e botões de 30px com `gap-1.5`. */
export function PagerFooter({ page, totalPages, onPageChange, summary, className = "" }: PagerFooterProps) {
  return (
    <div className={`flex items-center gap-4 py-0.75 ${summary ? "justify-between" : "justify-end"} ${className}`}>
      {summary ? (
        <div className="text-ds-ink-muted-48">
          Showing <span className="font-semibold">{summary.from}</span> to <span className="font-semibold">{summary.to}</span> of{" "}
          <span className="font-semibold">{summary.total}</span> {summary.noun}
        </div>
      ) : null}
      <nav aria-label="Pagination" className="flex items-center gap-1.5">
        <button type="button" aria-label="Previous page" className={PAGE_BUTTON_CLASS} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <Icon name="tabler:chevron-left" />
        </button>
        {visiblePages(page, totalPages).map((entry) => (
          <button
            key={entry}
            type="button"
            aria-label={`Page ${entry}`}
            aria-current={entry === page ? "page" : undefined}
            className={`${PAGE_BUTTON_CLASS} ${entry === page ? ACTIVE_BUTTON_CLASS : ""}`}
            onClick={() => onPageChange(entry)}
          >
            {entry}
          </button>
        ))}
        <button type="button" aria-label="Next page" className={PAGE_BUTTON_CLASS} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
          <Icon name="tabler:chevron-right" />
        </button>
      </nav>
    </div>
  );
}
