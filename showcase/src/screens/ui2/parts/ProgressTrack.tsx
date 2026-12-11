import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { toneBg, type Tone } from "./tones";

export type ProgressTrackProps = {
  /** Classe Tailwind de altura (`h-4`, `h-px`…). */
  height?: string;
  children: ReactNode;
  className?: string;
};

/** Trilha do Spark (`bg-default-100`, cantos de 4px). O `ProgressBar` do DS tem altura fixa e poucos tons. */
export function ProgressTrack({ height = "h-4", children, className }: ProgressTrackProps) {
  return (
    <div className={cn("flex w-full overflow-hidden rounded-ds-xs bg-ds-canvas-parchment", height, className)}>
      {children}
    </div>
  );
}

export type ProgressFillProps = {
  value: number;
  tone?: Tone;
  striped?: boolean;
  animated?: boolean;
  label?: string;
  className?: string;
  children?: ReactNode;
};

/** Preenchimento da trilha: largura em %, tom, listras e rótulo opcional. */
export function ProgressFill({
  value,
  tone = "primary",
  striped = false,
  animated = false,
  label,
  className,
  children,
}: ProgressFillProps) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      style={{ width: `${value}%` }}
      className={cn(
        "flex flex-col justify-center overflow-hidden whitespace-nowrap text-center transition-[width] duration-500",
        toneBg[tone],
        striped && "ui2-striped",
        animated && "ui2-striped-animated",
        className,
      )}
    >
      {children}
    </div>
  );
}
