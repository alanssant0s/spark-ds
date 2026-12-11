import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Text } from "../Text";

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  /** Texto à esquerda. No variant `pager`, fica na mesma linha dos controles. */
  summary?: string;
  /** `pager` é o rodapé compacto do Paces: setas e página atual. */
  variant?: "text" | "pager";
};

/** Páginas visíveis do pager: primeira, última e vizinhas da atual, com "gap" nos saltos. */
function pagerWindow(page: number, totalPages: number): Array<number | "gap"> {
  const wanted = new Set([1, totalPages, page - 1, page, page + 1]);
  const pages = [...wanted].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
  return pages.flatMap((value, index) =>
    index > 0 && value - pages[index - 1] > 1 ? (["gap", value] as const) : [value],
  );
}

/** Chevron do pager (tabler, 16px, traço 2), como no `.page-link` do Paces. */
function PagerChevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={direction === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

type PagerButtonProps = {
  label: string;
  onClick: () => void;
  children: ReactNode;
  current?: boolean;
  disabled?: boolean;
};

/** `.page-link` do Paces: quadrado de 30px, raio 4, borda hairline, 14px/400, sem fundo. */
function PagerButton({ label, onClick, children, current = false, disabled = false }: PagerButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex size-7.5 shrink-0 items-center justify-center rounded-ds-xs border border-solid font-ds-text text-ds-body leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50",
        current
          ? "border-ds-primary bg-ds-primary text-ds-on-primary"
          : "border-ds-hairline text-ds-ink hover:bg-ds-surface-pearl",
      )}
    >
      {children}
    </button>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
  summary,
  variant = "text",
}: PaginationProps) {
  if (variant === "pager") {
    return (
      <div className={cn("flex items-center justify-between gap-4", className)}>
        {summary ? (
          <Text variant="caption" tone="muted-48">
            {summary}
          </Text>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5">
          <PagerButton
            label="Página anterior"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <PagerChevron direction="left" />
          </PagerButton>
          {pagerWindow(page, totalPages).map((entry, index) =>
            entry === "gap" ? (
              <span key={`gap-${index}`} aria-hidden className="px-1 text-ds-ink-muted-48">
                …
              </span>
            ) : (
              <PagerButton
                key={entry}
                label={`Página ${entry}`}
                current={entry === page}
                onClick={() => onPageChange(entry)}
              >
                {entry}
              </PagerButton>
            ),
          )}
          <PagerButton
            label="Próxima página"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            <PagerChevron direction="right" />
          </PagerButton>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <Text variant="caption" tone="muted-80">
        {summary ?? `Página ${page} de ${totalPages}`}
      </Text>
      <div className="flex gap-2">
        <Button
          variant="pearl"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Anterior
        </Button>
        <Button
          variant="pearl"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Próxima
        </Button>
      </div>
    </div>
  );
}
