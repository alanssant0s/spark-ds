import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type PagerButtonProps = {
  active?: boolean;
  disabled?: boolean;
  label?: string;
  /** `md` = 37px (padrão do tema), `sm` = 34px (pager dos comentários da tarefa). */
  size?: "md" | "sm";
  onClick?: () => void;
  children: ReactNode;
};

const PAGER_SIZE_CLASS = { md: "size-9.25", sm: "size-8.5" } as const;

/** Botão redondo de paginação do Paces. */
export function PagerButton({ active = false, disabled, label, size = "md", onClick, children }: PagerButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        PAGER_SIZE_CLASS[size],
        "inline-flex items-center justify-center rounded-ds-full border font-ds-text text-ds-body font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-40",
        active
          ? "border-ds-primary bg-ds-primary text-ds-on-primary"
          : "border-ds-hairline bg-ds-canvas text-ds-ink hover:bg-ds-surface-pearl",
      )}
    >
      {children}
    </button>
  );
}

export type NumberedPagerProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

/** « 1 2 3 » centralizado (grid de projetos). */
export function NumberedPager({ page, totalPages, onPageChange }: NumberedPagerProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5">
      <PagerButton label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        «
      </PagerButton>
      {pages.map((value) => (
        <PagerButton key={value} active={value === page} onClick={() => onPageChange(value)}>
          {value}
        </PagerButton>
      ))}
      <PagerButton label="Next page" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        »
      </PagerButton>
    </nav>
  );
}
