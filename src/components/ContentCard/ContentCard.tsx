import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type ContentCardProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  media?: ReactNode;
  meta?: ReactNode;
  footer?: ReactNode;
  action?: ReactNode;
  indicator?: ReactNode;
  className?: string;
  /** Soft fill for status / channel cards. */
  tone?: "default" | "pearl" | "dark";
};

const toneClass: Record<NonNullable<ContentCardProps["tone"]>, string> = {
  default: "border-ds-hairline bg-ds-canvas/90",
  pearl: "border-ds-hairline bg-ds-surface-pearl",
  dark: "border-white/12 bg-ds-surface-tile-1 text-ds-on-dark",
};

export function ContentCard({
  title,
  description,
  eyebrow,
  media,
  meta,
  footer,
  action,
  indicator,
  className,
  tone = "default",
}: ContentCardProps) {
  return (
    <article
      className={cn(
        "ds-card flex flex-col overflow-hidden rounded-ds-lg border p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ds-primary/25",
        toneClass[tone],
        className,
      )}
    >
      {media ? <div className="mb-4 overflow-hidden rounded-ds-md">{media}</div> : null}

      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {eyebrow ? (
            <Text
              variant="fine-print"
              className={cn(
                "mb-1.5 block tracking-[0.12em] uppercase",
                tone === "dark" ? "text-white/55" : "text-ds-ink-muted-48",
              )}
            >
              {eyebrow}
            </Text>
          ) : null}
          <Text
            variant="tagline"
            as="h3"
            className={tone === "dark" ? "text-ds-on-dark" : undefined}
          >
            {title}
          </Text>
        </div>
        {indicator}
      </div>

      {description ? (
        <Text
          variant="caption"
          className={cn(
            "mb-4 block",
            tone === "dark" ? "text-white/70" : "text-ds-ink-muted-80",
          )}
        >
          {description}
        </Text>
      ) : null}

      {meta ? <div className="mb-4">{meta}</div> : null}

      {(footer || action) && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          {footer}
          {action}
        </div>
      )}
    </article>
  );
}
