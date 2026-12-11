import { cn } from "../../lib/cn";

export type ProgressBarTone = "primary" | "success" | "warning" | "danger";

export type ProgressBarProps = {
  value: number;
  className?: string;
  label?: string;
  tone?: ProgressBarTone;
};

const toneClass: Record<ProgressBarTone, string> = {
  primary: "bg-ds-primary",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
};

export function ProgressBar({
  value,
  className,
  label,
  tone = "primary",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-1.5 w-full overflow-hidden rounded-ds-pill bg-ds-surface-pearl", className)}
    >
      <div
        className={cn("h-full rounded-ds-pill transition-[width]", toneClass[tone])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
