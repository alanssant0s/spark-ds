import { Fragment } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type BreadcrumbItem = {
  label: string;
  href?: string;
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
        const interactive = !isLast && (item.onClick || item.href);

        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <Text variant="fine-print" tone="muted-48" as="span">
                /
              </Text>
            ) : null}
            {!interactive ? (
              <Text variant="fine-print" tone={isLast ? "ink" : "muted-48"} as="span">
                {item.label}
              </Text>
            ) : item.href ? (
              <a
                href={item.href}
                className="cursor-pointer font-ds-text text-ds-fine-print tracking-[-0.12px] text-ds-primary transition-opacity hover:opacity-80"
              >
                {item.label}
              </a>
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
