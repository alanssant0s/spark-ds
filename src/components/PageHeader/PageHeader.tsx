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
  className?: string;
};

export function PageHeader({
  title,
  description,
  actions,
  breadcrumb,
  density = "page",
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
    <div
      className={cn(
        "mb-ds-lg flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div>
        {breadcrumb ? <Breadcrumb items={breadcrumb} className="mb-2" /> : null}
        <Text variant="display-md">{title}</Text>
        {description ? (
          <Text variant="body" tone="muted-80" className="mt-2 max-w-2xl">
            {description}
          </Text>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}
