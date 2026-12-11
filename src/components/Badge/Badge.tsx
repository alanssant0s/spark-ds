import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BadgeTone = "neutral" | "primary" | "info" | "success" | "warning" | "danger";
export type BadgeSize = "md" | "dense";

export type BadgeProps = {
  tone?: BadgeTone;
  size?: BadgeSize;
  children: ReactNode;
  className?: string;
};

/** Spark: fundo = cor do tom a 15% de opacidade, texto na cor cheia. */
const toneClass: Record<BadgeTone, string> = {
  neutral: "bg-ds-ink-muted-80/15 text-ds-ink-muted-80",
  primary: "bg-ds-primary/15 text-ds-primary",
  info: "bg-ds-info/15 text-ds-info",
  success: "bg-ds-success/15 text-ds-success",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
};

/** Spark: 10.5px / 600, padding 1.5px 5px, raio 4px. */
const BADGE_TEXT = "text-[10.5px] leading-normal font-semibold";
const sizeClass: Record<BadgeSize, string> = {
  md: `px-1.25 py-[1.5px] ${BADGE_TEXT}`,
  dense: `px-1.25 py-[1.5px] ${BADGE_TEXT}`,
};

export function Badge({
  tone = "neutral",
  size = "md",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "ds-badge inline-flex items-center rounded-ds-xs font-ds-text whitespace-nowrap",
        toneClass[tone],
        sizeClass[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
