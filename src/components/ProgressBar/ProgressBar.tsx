import { cn } from "../../lib/cn";

export type ProgressBarProps = {
  value: number;
  className?: string;
  label?: string;
};

export function ProgressBar({ value, className, label }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("h-2 w-full overflow-hidden rounded-ds-pill bg-ds-hairline", className)}
    >
      <div
        className="h-full rounded-ds-pill bg-ds-primary transition-[width]"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
