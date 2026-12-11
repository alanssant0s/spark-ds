import type { ReactNode } from "react";
import { cn } from "@ds";
import { Icon } from "@/components/Icon";

import type { FinanceTone } from "@/data/finance/tone";

export type { FinanceTone };

/** Fundo suave + texto (badges `bg-x/15 text-x`). */
export const TONE_SOFT: Record<FinanceTone, string> = {
  primary: "bg-ds-primary/15 text-ds-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
  success: "bg-ds-success/15 text-ds-success",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
  info: "bg-ds-info/15 text-ds-info",
  neutral: "bg-ds-ink-muted-80/15 text-ds-ink-muted-80",
};

/** Só a cor do texto. */
export const TONE_TEXT: Record<FinanceTone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  info: "text-ds-info",
  neutral: "text-ds-ink-muted-48",
};

/** Cor sólida (ícones preenchidos, avatares). */
export const TONE_SOLID: Record<FinanceTone, string> = {
  primary: "bg-ds-primary text-ds-on-primary",
  secondary: "bg-ds-secondary text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  warning: "bg-ds-warning text-ds-on-primary",
  danger: "bg-ds-danger text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
  neutral: "bg-ds-ink-muted-48 text-ds-on-primary",
};

/**
 * `label` = `badge-label` das listas (10.5px, cantos retos);
 * `soft` = `badge` padrão dos cartões (10.5px, raio 4px, 1.575/5.25);
 * `block` = selo do cabeçalho da fatura (13px, raio 4px, 12/6).
 */
export type ToneBadgeVariant = "label" | "soft" | "block";

const BADGE_VARIANT_CLASS: Record<ToneBadgeVariant, string> = {
  label: "px-[8.4px] py-0.5 text-[10.5px]",
  soft: "rounded-ds-xs px-[5.25px] py-[1.575px] text-[10.5px]",
  block: "rounded-ds-xs px-3 py-1.5 text-[13px]",
};

export type ToneBadgeProps = {
  tone: FinanceTone;
  children: ReactNode;
  variant?: ToneBadgeVariant;
  className?: string;
};

/** Selo pequeno de status/tipo (`badge-label` do Spark: 10.5px/600, cantos retos, padding 2px 8.4px). */
export function ToneBadge({ tone, children, variant = "label", className }: ToneBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap font-ds-text leading-normal font-semibold",
        BADGE_VARIANT_CLASS[variant],
        TONE_SOFT[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const DOT_SIZE_CLASS = { xs: "size-3.25", sm: "size-3.5" } as const;

/** Status em texto com bolinha (coupons, gift cards, discounts); `sm` = bolinha de 14px (gift cards), `xs` = 13px. */
export function StatusDot({ tone, children, dotSize = "xs" }: { tone: FinanceTone; children: ReactNode; dotSize?: keyof typeof DOT_SIZE_CLASS }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-ds-text text-ds-caption", TONE_TEXT[tone])}>
      <Icon name="tabler:circle-filled" className={DOT_SIZE_CLASS[dotSize]} />
      {children}
    </span>
  );
}
