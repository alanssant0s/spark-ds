import { Fragment } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type BreadcrumbItem = {
  label: string;
  onClick?: () => void;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  className?: string;
};

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <Text variant="fine-print" tone="muted-48" as="span">
                /
              </Text>
            ) : null}
            {isLast || !item.onClick ? (
              <Text variant="fine-print" tone={isLast ? "ink" : "muted-48"} as="span">
                {item.label}
              </Text>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer font-ds-text text-ds-fine-print tracking-[-0.12px] text-ds-primary transition-opacity hover:opacity-80"
              >
                {item.label}
              </button>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
