import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { buildPageButtons } from "./tableLogic";

export interface DataTablePagerProps {
  /** Página atual, base 0. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Mostra os botões « e » (primeira/última página). */
  showEdges?: boolean;
}

const buttonClass =
  "inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-xs border border-ds-hairline bg-ds-canvas font-ds-text text-ds-body text-ds-ink-muted-80 transition-colors hover:border-ds-primary hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-default disabled:opacity-50 disabled:hover:border-ds-hairline disabled:hover:text-ds-ink-muted-80";

/** Paginação no estilo DataTables: « ‹ 1 2 3 › ». */
export function DataTablePager({ page, pageCount, onPageChange, showEdges = true }: DataTablePagerProps) {
  const lastPage = pageCount - 1;
  const atStart = page <= 0;
  const atEnd = page >= lastPage;

  return (
    <nav aria-label="Table pagination" className="flex items-center gap-0.5">
      {showEdges ? (
        <button type="button" aria-label="First page" className={buttonClass} disabled={atStart} onClick={() => onPageChange(0)}>
          <Icon name="tabler:chevrons-left" className="size-4" />
        </button>
      ) : null}
      <button type="button" aria-label="Previous page" className={buttonClass} disabled={atStart} onClick={() => onPageChange(page - 1)}>
        <Icon name="tabler:chevron-left" className="size-4" />
      </button>
      {buildPageButtons(page, pageCount).map((button, position) =>
        button === "ellipsis" ? (
          <span key={`ellipsis-${position}`} aria-hidden className="px-2 text-ds-ink-muted-48">
            …
          </span>
        ) : (
          <button
            key={button}
            type="button"
            aria-label={`Page ${button + 1}`}
            aria-current={button === page ? "page" : undefined}
            className={cn(
              buttonClass,
              button === page &&
                "border-ds-primary bg-ds-primary text-ds-on-primary hover:text-ds-on-primary",
            )}
            onClick={() => onPageChange(button)}
          >
            {button + 1}
          </button>
        ),
      )}
      <button type="button" aria-label="Next page" className={buttonClass} disabled={atEnd} onClick={() => onPageChange(page + 1)}>
        <Icon name="tabler:chevron-right" className="size-4" />
      </button>
      {showEdges ? (
        <button type="button" aria-label="Last page" className={buttonClass} disabled={atEnd} onClick={() => onPageChange(lastPage)}>
          <Icon name="tabler:chevrons-right" className="size-4" />
        </button>
      ) : null}
    </nav>
  );
}
