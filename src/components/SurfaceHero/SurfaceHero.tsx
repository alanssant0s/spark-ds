import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type SurfaceHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  live?: boolean;
  liveLabel?: string;
  className?: string;
  children?: ReactNode;
};

/** Opening band for dashboards. */
export function SurfaceHero({
  eyebrow,
  title,
  description,
  actions,
  live = false,
  liveLabel = "Ao vivo",
  className,
  children,
}: SurfaceHeroProps) {
  return (
    <section className={cn("ds-panel rounded-ds-lg p-6 md:p-7", className)}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {eyebrow ? (
              <Text
                variant="fine-print"
                tone="muted-48"
                className="tracking-[0.14em] uppercase"
              >
                {eyebrow}
              </Text>
            ) : null}
            {live ? (
              <span className="inline-flex items-center gap-1.5 rounded-ds-pill border border-ds-hairline bg-ds-canvas/70 px-2 py-0.5">
                <span className="ds-live-dot" aria-hidden />
                <Text variant="fine-print" tone="muted-80">
                  {liveLabel}
                </Text>
              </span>
            ) : null}
          </div>
          <Text variant="display-md" className="tracking-[-0.03em]">
            {title}
          </Text>
          {description ? (
            <Text variant="body" tone="muted-80" className="mt-2 max-w-2xl">
              {description}
            </Text>
          ) : null}
          {children}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>
        ) : null}
      </div>
    </section>
  );
}
