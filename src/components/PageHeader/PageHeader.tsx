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
   * `page` = marketing / section title (default).
   * `band` = operational chrome (~56px) for Legis-like modules.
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

  return (
    <div className={cn("mb-4 flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Text variant="display-md">{title}</Text>
        {breadcrumb && breadcrumbPlacement === "end" ? (
          <Breadcrumb items={breadcrumb} />
        ) : null}
      </div>
      {breadcrumb && breadcrumbPlacement === "above" ? (
        <Breadcrumb items={breadcrumb} className="-order-1" />
      ) : null}
      {description || actions ? (
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          {description ? (
            <Text variant="body" tone="muted-80" className="max-w-2xl">
              {description}
            </Text>
          ) : (
            <span />
          )}
          {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
