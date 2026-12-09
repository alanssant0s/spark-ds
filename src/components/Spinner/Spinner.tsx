import { cn } from "../../lib/cn";

export type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
};

const sizeClass = {
  sm: "size-4 border-2",
  md: "size-8 border-2",
  lg: "size-12 border-[3px]",
};

export function Spinner({ size = "md", className, label = "Carregando" }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "inline-block animate-spin rounded-full border-ds-hairline border-t-ds-primary",
        sizeClass[size],
        className,
      )}
    />
  );
}
