import { cn } from "@ds";
import { Icon } from "@/components/Icon";

const PAGER_BUTTON_CLASS =
  "inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-xs border p-0 font-ds-text text-ds-caption transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50";

export type ListFooterProps = {
  from: number;
  to: number;
  total: number;
  /** Substantivo do registro (`invoices`). */
  noun: string;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

/** Texto "Showing 1 to 8 of 10 invoices" com os números em semibold, como o `data-table-pagination-info` do Spark. */
function PaginationInfo({ from, to, total, noun }: Pick<ListFooterProps, "from" | "to" | "total" | "noun">) {
  return (
    <p className="m-0 font-ds-text text-ds-caption text-ds-ink-muted-48">
      Showing <span className="font-semibold">{from}</span> to <span className="font-semibold">{to}</span> of{" "}
      <span className="font-semibold">{total}</span> {noun}
    </p>
  );
}

/**
 * Rodapé de listagem do Spark: contagem à esquerda e pager `pagination-sm` à direita
 * (botões de 30px, raio 4px, gap de 6px, ativo em `primary`).
 * O `Table` põe `py-3` no rodapé; o `py-0.75` completa os 15px de padding vertical do original.
 */
export function ListFooter({ from, to, total, noun, page, totalPages, onPageChange }: ListFooterProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const idle = "border-ds-hairline bg-ds-canvas text-ds-ink hover:border-ds-ink-muted-48";
  return (
    <div className="flex items-center py-0.75 justify-between gap-4">
      <PaginationInfo from={from} to={to} total={total} noun={noun} />
      <nav aria-label="Pagination" className="flex items-center gap-1.5">
        <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={cn(PAGER_BUTTON_CLASS, idle)}>
          <Icon name="tabler:chevron-left" className="size-4" />
        </button>
        {pages.map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`Page ${value}`}
            aria-current={value === page ? "page" : undefined}
            onClick={() => onPageChange(value)}
            className={cn(PAGER_BUTTON_CLASS, value === page ? "border-ds-primary bg-ds-primary text-ds-on-primary" : idle)}
          >
            {value}
          </button>
        ))}
        <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className={cn(PAGER_BUTTON_CLASS, idle)}>
          <Icon name="tabler:chevron-right" className="size-4" />
        </button>
      </nav>
    </div>
  );
}
