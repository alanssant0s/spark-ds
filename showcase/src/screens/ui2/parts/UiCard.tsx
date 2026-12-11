import { useContext, useState, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { CatalogCard } from "@/components/blocks/CatalogCard";
import { CollapsibleCardsContext } from "./collapsibleContext";
import "./ui2.css";

export type UiCardProps = {
  title: ReactNode;
  /** Texto de apoio em cinza, acima dos exemplos (no Paces fica dentro do corpo). */
  description?: ReactNode;
  /** Remove o botão que recolhe o cartão (ex.: cartão cujas abas já estão no cabeçalho). */
  collapsible?: boolean;
  /** Conteúdo extra no cabeçalho, antes do botão de recolher. */
  actions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
};

/**
 * Cartão de catálogo: título, descrição e exemplos.
 * O botão do cabeçalho recolhe o corpo (`data-action="card-toggle"` do Paces).
 * O corpo continua montado quando recolhido, então estados internos não se perdem.
 */
export function UiCard({
  title,
  description,
  collapsible,
  actions,
  className,
  bodyClassName,
  children,
}: UiCardProps) {
  const collapsibleByDefault = useContext(CollapsibleCardsContext);
  const isCollapsible = collapsible ?? collapsibleByDefault;
  const [collapsed, setCollapsed] = useState(false);

  const toggle = isCollapsible ? (
    <button
      type="button"
      aria-label={collapsed ? "Expandir cartão" : "Recolher cartão"}
      aria-expanded={!collapsed}
      onClick={() => setCollapsed((value) => !value)}
      className="inline-flex size-6 cursor-pointer appearance-none items-center justify-center rounded-ds-full border-0 bg-ds-surface-pearl p-0 text-ds-ink transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
    >
      <Icon name="tabler:chevron-up" className={cn("size-4 transition-transform", collapsed && "rotate-180")} />
    </button>
  ) : null;

  return (
    <CatalogCard
      title={title}
      actions={
        <>
          {actions}
          {toggle}
        </>
      }
      className={className}
      bodyClassName={cn(collapsed && "hidden", bodyClassName)}
    >
      {description ? (
        <p className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-48">{description}</p>
      ) : null}
      {children}
    </CatalogCard>
  );
}
