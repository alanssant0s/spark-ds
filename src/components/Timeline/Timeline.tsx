import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TimelineTone = "primary" | "success" | "warning" | "danger" | "info";

export type TimelineItem = {
  id: string;
  title: ReactNode;
  time?: ReactNode;
  description?: ReactNode;
  tone?: TimelineTone;
  /** Ícone dentro do marcador. Sem ele, o marcador é um ponto. */
  icon?: ReactNode;
};

export type TimelineProps = {
  items: TimelineItem[];
  className?: string;
};

const TONE_CLASS: Record<TimelineTone, string> = {
  primary: "bg-ds-primary-soft text-ds-primary",
  success: "bg-ds-success-soft text-ds-success",
  warning: "bg-ds-warning-soft text-ds-warning",
  danger: "bg-ds-danger-soft text-ds-danger",
  info: "bg-ds-info-soft text-ds-info",
};

/** Linha do tempo vertical com marcador e conector. */
export function Timeline({ items, className }: TimelineProps) {
  return (
    <ol className={cn("m-0 list-none p-0", className)}>
      {items.map((item, index) => (
        <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
          {index < items.length - 1 ? (
            <span aria-hidden className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-ds-hairline" />
          ) : null}
          <span
            aria-hidden
            className={cn(
              "relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full",
              TONE_CLASS[item.tone ?? "primary"],
            )}
          >
            {item.icon ?? <span className="size-2 rounded-full bg-current" />}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="m-0 font-ds-text text-ds-body font-semibold text-ds-ink">{item.title}</p>
              {item.time ? (
                <span className="font-ds-text text-ds-caption text-ds-ink-muted-48">{item.time}</span>
              ) : null}
            </div>
            {item.description ? (
              <div className="mt-1 font-ds-text text-ds-caption text-ds-ink-muted-80">{item.description}</div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
