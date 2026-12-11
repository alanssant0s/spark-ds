import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Badge } from "../Badge";
import { Text } from "../Text";
import { Sparkline } from "../Sparkline";

export type StatCardProps = {
  label: ReactNode;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  hint?: string;
  footer?: ReactNode;
  icon?: ReactNode;
  sparkline?: number[];
  className?: string;
  /** Compact KPI used as a clickable filter (Legis supporters cards). */
  density?: "comfortable" | "compact";
  /**
   * `stack` is the vertical card.
   * `metric` matches the Spark attendance row: icon, value + delta, label.
   */
  layout?: "stack" | "metric";
  selected?: boolean;
  onClick?: () => void;
};

export function StatCard({
  label,
  value,
  delta,
  deltaTone = "neutral",
  hint,
  footer,
  icon,
  sparkline,
  className,
  density = "comfortable",
  layout = "stack",
  selected = false,
  onClick,
}: StatCardProps) {
  const interactive = Boolean(onClick);
  const classNames = cn(
    "ds-card group border border-ds-hairline bg-ds-canvas/90 text-left backdrop-blur-sm transition-all duration-200",
    layout === "stack" &&
      density === "comfortable" &&
      "rounded-ds-lg p-5 hover:-translate-y-0.5 hover:border-ds-primary/25",
    layout === "stack" && density === "compact" && "rounded-ds-md p-3.5 hover:border-ds-primary/30",
    layout === "metric" && "rounded-ds-lg px-4 py-4",
    selected &&
      "border-ds-primary bg-ds-primary/[0.04] shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-ds-primary)_40%,transparent)]",
    interactive && "cursor-pointer",
    className,
  );

  const deltaBadgeTone =
    deltaTone === "up" ? "success" : deltaTone === "down" ? "danger" : "neutral";
  const deltaClass =
    deltaTone === "up"
      ? "text-ds-success"
      : deltaTone === "down"
        ? "text-ds-danger"
        : "text-ds-ink-muted-48";

  const metricBody = (
    <div className="flex items-center gap-3">
      {icon ? (
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ds-surface-pearl text-ds-ink-muted-80">
          {icon}
        </span>
      ) : null}
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <Text variant="tagline" as="p" className="tabular-nums">
            {value}
          </Text>
          {delta ? (
            <span className={cn("font-ds-text text-ds-caption font-semibold", deltaClass)}>
              {delta}
              {deltaTone === "up" ? " ↑" : deltaTone === "down" ? " ↓" : ""}
            </span>
          ) : null}
        </div>
        <Text variant="caption" tone="muted-48" as="p" className="mt-0.5">
          {label}
        </Text>
      </div>
    </div>
  );

  const body = layout === "metric" ? metricBody : (
    <>
      <div
        className={cn(
          "flex items-start justify-between gap-3",
          density === "comfortable" ? "mb-3" : "mb-2",
        )}
      >
        <Text variant="caption" tone="muted-80" as="p">
          {label}
        </Text>
        {icon ? (
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-ds-md bg-ds-primary/10 text-ds-primary transition-colors group-hover:bg-ds-primary group-hover:text-ds-on-primary",
              density === "comfortable" ? "size-9" : "size-7 text-[13px]",
            )}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <Text
        variant={density === "compact" ? "tagline" : "display-md"}
        as="p"
        className="tracking-[-0.03em] tabular-nums"
      >
        {value}
      </Text>
      {(delta || hint) && (
        <div
          className={cn(
            "mt-1.5 flex flex-wrap items-center gap-2",
            density === "compact" && "mt-1",
          )}
        >
          {delta ? (
            <Badge tone={deltaBadgeTone} size="dense">
              {delta}
            </Badge>
          ) : null}
          {hint ? (
            <Text variant="fine-print" tone="muted-48" as="span">
              {hint}
            </Text>
          ) : null}
        </div>
      )}
      {sparkline ? (
        <div className={density === "compact" ? "mt-2.5" : "mt-4"}>
          <Sparkline
            values={sparkline}
            tone={deltaTone === "down" ? "danger" : deltaTone === "up" ? "success" : "primary"}
          />
        </div>
      ) : null}
      {footer ? <div className="mt-3">{footer}</div> : null}
    </>
  );

  if (interactive) {
    return (
      <button type="button" aria-pressed={selected} onClick={onClick} className={classNames}>
        {body}
      </button>
    );
  }

  return <article className={classNames}>{body}</article>;
}
