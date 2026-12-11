import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { Tone } from "@/data/ecommerce/types";
import { TONE_SOFT } from "./tones";

export type ToneBadgeSize = "base" | "sm" | "md";

export type ToneBadgeProps = {
  tone: Tone;
  children: ReactNode;
  className?: string;
  /**
   * `base` = `.badge` do Spark (10.5px/600); `sm` = `text-2xs` (11px/600);
   * `md` = selo de indicador (13px/500, 20px de altura).
   */
  size?: ToneBadgeSize;
};

const SIZE_CLASS: Record<ToneBadgeSize, string> = {
  base: "px-[5.25px] py-[1.575px] text-[10.5px] leading-normal font-semibold",
  sm: "px-[5.25px] py-[1.575px] text-[11px] leading-normal font-semibold",
  md: "h-5 px-[6.5px] text-xs font-medium",
};

/** Badge suave com os seis tons do Spark (o `Badge` do DS cobre só cinco). */
export function ToneBadge({ tone, children, className, size = "base" }: ToneBadgeProps) {
  return (
    <span className={cn("inline-flex items-center justify-center gap-1 rounded-sm font-ds-text whitespace-nowrap", SIZE_CLASS[size], TONE_SOFT[tone], className)}>
      {children}
    </span>
  );
}
