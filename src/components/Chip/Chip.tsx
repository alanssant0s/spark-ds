import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type ChipSize = "md" | "dense";

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  size?: ChipSize;
  children: ReactNode;
};

const sizeClass: Record<ChipSize, string> = {
  md: "px-4 py-3 text-ds-caption leading-[1.43] tracking-[-0.224px]",
  dense: "h-7 px-2.5 text-[12px] leading-none",
};

export function Chip({
  selected = false,
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "inline-flex items-center rounded-ds-pill bg-ds-canvas font-ds-text font-normal text-ds-ink transition-transform active:scale-95",
        sizeClass[size],
        selected
          ? "border-2 border-ds-primary-focus"
          : "border border-ds-hairline",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
