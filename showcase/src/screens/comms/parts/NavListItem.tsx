import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

export type NavListItemProps = {
  /** Ausente nas listas sem ícone (ex.: conversas recentes do Pro AI). */
  icon?: string;
  label: string;
  active?: boolean;
  /** Cor do ícone (classe de token), ex. `text-ds-primary`. */
  iconClassName?: string;
  /** Conteúdo à direita (badge de contagem). */
  trailing?: ReactNode;
  onClick?: () => void;
  /** Ícone menor, usado nas listas de etiqueta/categoria. */
  small?: boolean;
  /** `social` (feed): peso 600 e gap 9px; `list` (e-mail, arquivos, AI): peso 500 e gap 8px. */
  variant?: "list" | "social" | "ai";
};

const VARIANT_CLASS = {
  list: "gap-2 px-3 py-2 font-medium",
  social: "gap-2.25 px-3 py-2 font-semibold",
  ai: "gap-3 px-3.75 py-2.25 font-medium",
} as const;

/** Item de navegação lateral dos apps (e-mail, arquivos, feed, AI). */
export function NavListItem({ icon, label, active = false, iconClassName, trailing, onClick, small = false, variant = "list" }: NavListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={[
        "flex w-full cursor-pointer items-center rounded-ds-xs text-left font-ds-text text-ds-body text-ds-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        VARIANT_CLASS[variant],
        active ? "bg-ds-canvas-parchment" : "hover:bg-ds-canvas-parchment",
      ].join(" ")}
    >
      {icon ? (
        <Icon name={icon} className={[small ? "size-3.5" : variant === "ai" ? "size-3.75" : "size-4", iconClassName ?? "text-ds-ink-muted-80"].join(" ")} />
      ) : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {trailing}
    </button>
  );
}
