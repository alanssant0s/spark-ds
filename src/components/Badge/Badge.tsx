import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";
export type BadgeSize = "md" | "dense";

export type BadgeProps = {
  tone?: BadgeTone;
  size?: BadgeSize;
  children: ReactNode;
  className?: string;
};

const toneClass: Record<BadgeTone, string> = {
  neutral: "bg-ds-canvas-parchment text-ds-ink-muted-80",
  primary: "bg-ds-primary/10 text-ds-primary",
  success: "bg-[#28c840]/15 text-[#1a7f2c]",
  warning: "bg-[#febc2e]/20 text-[#8a6a00]",
  danger: "bg-ds-primary/15 text-ds-primary",
};

const sizeClass: Record<BadgeSize, string> = {
  md: "px-2.5 py-1 text-ds-fine-print tracking-[-0.12px]",
  dense: "h-[22px] px-1.5 text-[11px] leading-none tracking-[-0.08px]",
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
        "inline-flex items-center rounded-ds-pill font-ds-text font-medium",
        toneClass[tone],
        sizeClass[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
