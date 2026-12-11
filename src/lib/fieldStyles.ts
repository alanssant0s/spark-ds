import { cn } from "./cn";

export type FieldControlSize = "sm" | "md";

/** Spark: controles de 37px, raio 4px, texto de 14px (toolbar e formulário compartilham a medida). */
const CONTROL_BASE = "h-9.25 rounded-ds-xs px-3 font-ds-text text-ds-body";

const sizeClass: Record<FieldControlSize, string> = {
  sm: CONTROL_BASE,
  md: CONTROL_BASE,
};

/** Shared control surface for TextField / Select trigger / Autocomplete. */
export function fieldControlClass({
  error,
  size = "md",
  className,
}: {
  error?: boolean;
  size?: FieldControlSize;
  className?: string;
} = {}) {
  return cn(
    // appearance/border reset: hosts sem preflight (ex.: AdSpark) — Select é <button>.
    "ds-field w-full appearance-none border border-solid bg-ds-canvas font-normal leading-none text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    sizeClass[size],
    error
      ? "border-ds-primary"
      : "border-ds-hairline hover:border-ds-ink-muted-48",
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
    "ds-field w-full resize-y rounded-ds-lg border border-solid bg-ds-canvas px-3.5 py-2.5 font-ds-text text-ds-body font-normal tracking-[-0.374px] text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    error
      ? "border-ds-primary"
      : "border-ds-hairline hover:border-ds-ink-muted-48",
    className,
  );
}
