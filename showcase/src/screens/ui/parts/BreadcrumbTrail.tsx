import { Fragment } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { BreadcrumbExample, BreadcrumbVariant } from "../../../data/ui/breadcrumbs";

const variantClass: Record<BreadcrumbVariant, string> = {
  plain: "py-2.5",
  tinted: "mb-2.5 bg-ds-surface-pearl/50 p-2.5 last:mb-0",
};

/**
 * Trilha de navegação do Spark (`ol` com chevrons e ícone opcional).
 * O `Breadcrumb` do DS usa "›" e não aceita ícones, então este bloco é local.
 */
export function BreadcrumbTrail({
  crumbs,
  iconClassName,
  variant,
}: BreadcrumbExample & { variant: BreadcrumbVariant }) {
  const lastIndex = crumbs.length - 1;
  return (
    <nav aria-label="Breadcrumb" className={variantClass[variant]}>
      <ol className="flex items-center font-medium whitespace-nowrap">
        {crumbs.map((crumb, index) => {
          const isCurrent = index === lastIndex;
          const icon = crumb.icon ? <Icon name={crumb.icon} className={iconClassName} /> : null;
          return (
            <Fragment key={crumb.label}>
              {isCurrent ? (
                <li aria-current="page" className="inline-flex items-center truncate text-ds-ink-muted-48">
                  {icon}
                  {crumb.label}
                </li>
              ) : (
                <li className="inline-flex items-center">
                  <a
                    href="#ui-breadcrumb"
                    onClick={(event) => event.preventDefault()}
                    className={cn(
                      "flex items-center transition-colors hover:text-ds-primary",
                      variant === "plain" ? "text-ds-ink-muted-80" : "text-ds-ink",
                    )}
                  >
                    {icon}
                    {crumb.label}
                  </a>
                  <Icon name="tabler:chevron-right" className="m-0.75 pe-1 text-base text-ds-ink-muted-48" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
