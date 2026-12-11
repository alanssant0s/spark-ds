import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CardProps = {
  title?: ReactNode;
  description?: ReactNode;
  /** Ações alinhadas à direita do cabeçalho. */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Remove o padding do corpo (tabelas e mídia encostadas na borda). */
  flush?: boolean;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
};

/** Cartão padrão do Paces: borda fina, sombra leve, cabeçalho com divisor tracejado. */
export function Card({
  title,
  description,
  actions,
  footer,
  flush = false,
  className,
  bodyClassName,
  children,
}: CardProps) {
  const hasHeader = Boolean(title || description || actions);
  return (
    <section
      className={cn(
        "ds-card flex min-w-0 flex-col rounded-ds-xs bg-ds-canvas",
        className,
      )}
    >
      {hasHeader ? (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3.75">
          <div className="min-w-0">
            {title ? (
              <h2 className="font-ds-secondary text-ds-card-title font-medium text-[color:var(--color-ds-body)]">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-0.5 font-ds-text text-ds-caption text-ds-ink-muted-48">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
        </header>
      ) : null}
      <div className={cn("min-w-0 flex-1", flush ? "" : "p-5", bodyClassName)}>{children}</div>
      {footer ? (
        <footer className="border-t border-dashed border-ds-hairline px-5 py-3">{footer}</footer>
      ) : null}
    </section>
  );
}
