import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";
import { Breadcrumb, type BreadcrumbItem } from "../Breadcrumb";

export type PageHeaderDensity = "page" | "band";

export type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumb?: BreadcrumbItem[];
  /**
   * `page` = cabeçalho de página do Spark (título 16px na mesma linha das ações).
   * `band` = faixa operacional antiga (~56px, com divisória).
   */
  density?: PageHeaderDensity;
  /** `end` coloca o breadcrumb na mesma linha do título, à direita. */
  breadcrumbPlacement?: "above" | "end";
  className?: string;
};

export function PageHeader({
  title,
  description,
  actions,
  breadcrumb,
  density = "page",
  breadcrumbPlacement = "end",
  className,
}: PageHeaderProps) {
  if (density === "band") {
    return (
      <div
        className={cn(
          "mb-ds-md flex min-h-12 flex-col gap-2 border-b border-ds-hairline pb-3 md:flex-row md:items-end md:justify-between",
          className,
        )}
      >
        <div className="min-w-0">
          {breadcrumb ? <Breadcrumb items={breadcrumb} className="mb-1" /> : null}
          <Text variant="tagline" className="truncate">
            {title}
          </Text>
          {description ? (
            <Text variant="caption" tone="muted-48" className="mt-0.5 block truncate">
              {description}
            </Text>
          ) : null}
        </div>
        {actions ? (
          <div className="flex max-w-full shrink-0 flex-wrap items-end justify-end gap-2">
            {actions}
          </div>
        ) : null}
      </div>
    );
  }

  const trail =
    breadcrumb && breadcrumb.length > 0 ? (
      <Breadcrumb
        items={breadcrumb}
        size={breadcrumbPlacement === "above" ? "fine" : "body"}
        tone="spark"
        separator={breadcrumbPlacement === "above" ? "/" : undefined}
      />
    ) : null;

  if (breadcrumbPlacement === "above") {
    return (
      <header className={cn("flex flex-col gap-1.5 pt-4 pb-2", className)}>
        {trail}
        <h1 className="m-0 font-ds-secondary text-xl leading-7 font-bold text-ds-ink">
          {title}
        </h1>
        {description ? (
          <Text variant="caption" tone="muted-80">
            {description}
          </Text>
        ) : null}
        {actions ? <div className="flex flex-wrap gap-2 pt-1">{actions}</div> : null}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "flex min-h-15 flex-col justify-center gap-2 py-2 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="m-0 font-ds-secondary text-base leading-6 font-bold text-ds-ink">
          {title}
        </h1>
        {description ? (
          <Text variant="caption" tone="muted-80" className="mt-0.5">
            {description}
          </Text>
        ) : null}
      </div>
      {trail || actions ? (
        <div className="flex max-w-full shrink-0 flex-wrap items-center justify-end gap-3">
          {trail}
          {actions}
        </div>
      ) : null}
    </header>
  );
}
