import type { ReactNode } from "react";
import type { AvatarTone } from "@/data/comms/people";

export type BadgeVariant = "solid" | "soft" | "outline";

export type ToneBadgeProps = {
  tone: AvatarTone | "light" | "neutral";
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
  /** `badge-label` do Paces: padding 2px × 0.8em (rótulos de categoria/tag). */
  label?: boolean;
};

const SOLID: Record<ToneBadgeProps["tone"], string> = {
  primary: "bg-ds-primary text-ds-on-primary",
  secondary: "bg-ds-secondary text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  warning: "bg-ds-warning text-ds-on-primary",
  danger: "bg-ds-danger text-ds-on-primary",
  dark: "bg-ds-surface-black text-ds-on-primary",
  light: "bg-ds-canvas-parchment text-ds-ink",
  neutral: "bg-ds-canvas-parchment text-ds-ink-muted-80",
};

const SOFT: Record<ToneBadgeProps["tone"], string> = {
  primary: "bg-ds-primary/15 text-ds-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
  info: "bg-ds-info/15 text-ds-info",
  success: "bg-ds-success/15 text-ds-success",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
  dark: "bg-ds-surface-black/15 text-ds-ink",
  light: "bg-ds-canvas-parchment text-ds-ink",
  neutral: "bg-ds-canvas-parchment text-ds-ink-muted-80",
};

const OUTLINE = "border border-ds-hairline bg-transparent text-ds-ink-muted-80";

/** Badge do Paces: sólido, translúcido (`badge-label`) ou com contorno. */
export function ToneBadge({ tone, variant = "solid", children, className, label = false }: ToneBadgeProps) {
  const toneClass = variant === "solid" ? SOLID[tone] : variant === "soft" ? SOFT[tone] : OUTLINE;
  return (
    <span
      className={[
        `inline-flex items-center gap-1 whitespace-nowrap rounded-ds-xs ${label ? "px-[0.8em] py-0.5" : "px-1.25 py-[1.5px]"} font-ds-text text-[10.5px] font-semibold leading-normal`,
        toneClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
