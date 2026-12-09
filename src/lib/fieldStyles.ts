import { cn } from "./cn";

/** Shared Apple-pill control surface for TextField / Select trigger. */
export function fieldControlClass({
  error,
  className,
}: {
  error?: boolean;
  className?: string;
} = {}) {
  return cn(
    "h-11 w-full rounded-ds-pill border bg-ds-canvas px-5 font-ds-text text-ds-body font-normal tracking-[-0.374px] text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    error ? "border-ds-primary" : "border-black/8 hover:border-black/16",
    className,
  );
}

/** Multi-line surface (TextArea) — lg radius, not pill. */
export function fieldAreaClass({
  error,
  className,
}: {
  error?: boolean;
  className?: string;
} = {}) {
  return cn(
    "w-full resize-y rounded-ds-lg border bg-ds-canvas px-4 py-3 font-ds-text text-ds-body font-normal tracking-[-0.374px] text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    error ? "border-ds-primary" : "border-black/8 hover:border-black/16",
    className,
  );
}
