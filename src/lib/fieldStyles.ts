import { cn } from "./cn";

export type FieldControlSize = "sm" | "md";

const sizeClass: Record<FieldControlSize, string> = {
  // Toolbar / page header — alinha com Button sm (h-9, radius md).
  sm: "h-9 rounded-ds-md px-3 font-ds-text text-ds-caption tracking-[-0.224px]",
  // Form padrão — radius md (no Snowflake = 8px; evita cápsula do pill 45px).
  md: "h-10 rounded-ds-md px-3.5 font-ds-text text-ds-body tracking-[-0.374px]",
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
    "w-full appearance-none border border-solid bg-ds-canvas font-normal leading-none text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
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
    "w-full resize-y rounded-ds-lg border border-solid bg-ds-canvas px-3.5 py-2.5 font-ds-text text-ds-body font-normal tracking-[-0.374px] text-ds-ink transition-colors placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    error
      ? "border-ds-primary"
      : "border-ds-hairline hover:border-ds-ink-muted-48",
    className,
  );
}
