import { Fragment, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
  /** `body` = 14px (cabeçalho de página do Spark); `caption` = 14px menor; `fine` = 12px, discreto. */
  size?: "fine" | "caption" | "body";
  /** Separador entre itens. Padrão: "›". */
  separator?: ReactNode;
  /** `ink`: links e item atual em tinta cheia, atual em cinza-claro (Spark). */
  tone?: "default" | "spark";
};

const TEXT_CLASS = {
  fine: "text-ds-fine-print",
  caption: "text-ds-caption",
  body: "text-ds-body",
} as const;

export function Breadcrumb({
  items,
  className,
  size = "caption",
  separator = "›",
  tone = "default",
}: BreadcrumbProps) {
  const isSpark = tone === "spark";
  const textClass = TEXT_CLASS[size];
  const linkClass = cn(
    "cursor-pointer font-ds-text transition-colors hover:text-ds-primary",
    textClass,
    isSpark ? "font-normal text-ds-ink" : "font-medium text-ds-ink-muted-80",
  );

  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const interactive = !isLast && (item.onClick || item.href);

        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <span
                aria-hidden
                className={cn(
                  "inline-flex items-center font-ds-text",
                  textClass,
                  isSpark ? "text-ds-ink" : "text-ds-ink-muted-48",
                )}
              >
                {separator}
              </span>
            ) : null}
            {!interactive ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className={cn(
                  "font-ds-text",
                  textClass,
                  isLast && !isSpark && "text-ds-ink",
                  isLast && isSpark && "text-ds-ink-muted-48",
                  !isLast && (isSpark ? "text-ds-ink" : "text-ds-ink-muted-48"),
                )}
              >
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                onClick={event => {
                  if (!item.onClick) return
                  // SPA: o app controla a navegação; href fica para abrir em nova aba / progressive enhancement.
                  event.preventDefault()
                  item.onClick()
                }}
                className={linkClass}
              >
                {item.label}
              </a>
            ) : (
              <button type="button" onClick={item.onClick} className={linkClass}>
                {item.label}
              </button>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
