import { Icon } from "@/components/Icon";

export type RoundPagerProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Quando a lista tem elipse (`..`) no tema, passe as páginas visíveis. */
  items?: Array<number | "gap">;
  /** Usa « » em vez de chevrons. */
  guillemets?: boolean;
};

const BASE =
  "inline-flex size-8.5 items-center justify-center rounded-ds-full text-ds-caption font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:opacity-50";

/** Paginação circular do blog/fórum do Paces. */
export function RoundPager({ page, totalPages, onPageChange, items, guillemets = false }: RoundPagerProps) {
  const entries: Array<number | "gap"> = items ?? Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label="Pagination" className="mx-auto flex items-center justify-center gap-1.5">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={`${BASE} border border-ds-hairline text-ds-ink hover:bg-ds-canvas-parchment hover:text-ds-primary`}
      >
        {guillemets ? <span aria-hidden>«</span> : <Icon name="tabler:chevron-left" />}
      </button>
      {entries.map((entry, index) =>
        entry === "gap" ? (
          <span
            key={`gap-${index}`}
            className={`${BASE} border border-ds-hairline text-ds-ink`}
            aria-hidden
          >
            ..
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            aria-current={entry === page ? "page" : undefined}
            onClick={() => onPageChange(entry)}
            className={
              entry === page
                ? `${BASE} bg-ds-primary text-ds-on-primary`
                : `${BASE} border border-ds-hairline text-ds-ink hover:bg-ds-canvas-parchment hover:text-ds-primary`
            }
          >
            {entry}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={`${BASE} border border-ds-hairline text-ds-ink hover:bg-ds-canvas-parchment hover:text-ds-primary`}
      >
        {guillemets ? <span aria-hidden>»</span> : <Icon name="tabler:chevron-right" />}
      </button>
    </nav>
  );
}
