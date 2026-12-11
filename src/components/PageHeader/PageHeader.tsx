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
  /** `end` só vale quando não há ações: o caminho fica à direita do título. */
  breadcrumbPlacement?: "above" | "end";
  className?: string;
};

export function PageHeader({
  title,
  description,
  actions,
  breadcrumb,
  density = "page",
  breadcrumbPlacement = "above",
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

  const trailBesideTitle = breadcrumbPlacement === "end" && !actions;
  const trail =
    breadcrumb && breadcrumb.length > 0 ? (
      <Breadcrumb
        items={breadcrumb}
        size="fine"
        tone="spark"
        separator="/"
      />
    ) : null;

  return (
    <header className={cn("flex flex-col gap-1 py-2", className)}>
      {trail && !trailBesideTitle ? trail : null}
      <div className="flex min-h-12 flex-col justify-center gap-3 sm:flex-row sm:items-end sm:justify-between">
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
        {trailBesideTitle || actions ? (
          <div className="flex max-w-full shrink-0 flex-wrap items-end justify-end gap-3">
            {trailBesideTitle ? trail : null}
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}
