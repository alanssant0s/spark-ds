import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text, type TextVariant } from "../Text";
import { Button } from "../Button";
import { Link } from "../Link";

export type ProductTileSurface = "light" | "parchment" | "dark" | "dark-2" | "dark-3";

export type ProductTileProps = HTMLAttributes<HTMLElement> & {
  surface?: ProductTileSurface;
  title: string;
  tagline?: string;
  eyebrow?: string;
  titleVariant?: Extract<TextVariant, "hero-display" | "display-lg" | "display-md">;
  primaryAction?: { label: string; href?: string; onClick?: () => void };
  secondaryAction?: { label: string; href?: string; onClick?: () => void };
  media?: ReactNode;
  mediaPosition?: "below" | "above";
  compact?: boolean;
  children?: ReactNode;
};

const surfaceClass: Record<ProductTileSurface, string> = {
  light: "bg-ds-canvas text-ds-ink",
  parchment: "bg-ds-canvas-parchment text-ds-ink",
  dark: "bg-ds-surface-tile-1 text-ds-on-dark",
  "dark-2": "bg-ds-surface-tile-2 text-ds-on-dark",
  "dark-3": "bg-ds-surface-tile-3 text-ds-on-dark",
};

function isDark(surface: ProductTileSurface): boolean {
  return surface === "dark" || surface === "dark-2" || surface === "dark-3";
}

export function ProductTile({
  surface = "light",
  title,
  tagline,
  eyebrow,
  titleVariant = "display-lg",
  primaryAction,
  secondaryAction,
  media,
  mediaPosition = "below",
  compact = false,
  children,
  className,
  ...props
}: ProductTileProps) {
  const dark = isDark(surface);

  return (
    <section
      className={cn(
        "w-full rounded-ds-none px-6 md:px-20",
        compact ? "py-12 md:py-16" : "py-ds-section",
        surfaceClass[surface],
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-[980px] flex-col items-center text-center gap-ds-sm">
        {media && mediaPosition === "above" ? (
          <div className="mb-ds-lg w-full max-w-[820px] [&_img]:mx-auto [&_img]:shadow-[var(--shadow-ds-product)]">
            {media}
          </div>
        ) : null}

        {eyebrow ? (
          <Text
            variant="caption-strong"
            tone={dark ? "muted" : "muted-80"}
            as="p"
            className="uppercase tracking-[0.08em]"
          >
            {eyebrow}
          </Text>
        ) : null}

        <Text variant={titleVariant} tone={dark ? "on-dark" : "ink"}>
          {title}
        </Text>

        {tagline ? (
          <Text
            variant={titleVariant === "hero-display" ? "lead" : "lead"}
            tone={dark ? "on-dark" : "ink"}
            className="max-w-[640px]"
          >
            {tagline}
          </Text>
        ) : null}

        {(primaryAction || secondaryAction) && (
          <div className="mt-ds-xs flex flex-wrap items-center justify-center gap-ds-sm">
            {primaryAction ? (
              primaryAction.href ? (
                <a href={primaryAction.href}>
                  <Button size="lg" variant="primary">
                    {primaryAction.label}
                  </Button>
                </a>
              ) : (
                <Button
                  size="lg"
                  variant="primary"
                  onClick={primaryAction.onClick}
                >
                  {primaryAction.label}
                </Button>
              )
            ) : null}

            {secondaryAction ? (
              secondaryAction.href ? (
                <Link
                  href={secondaryAction.href}
                  onDark={dark}
                  className="inline-flex h-[50px] items-center rounded-ds-lg border border-current px-[22px] text-[17px] font-ds-text font-medium leading-none tracking-[-0.02em]"
                >
                  {secondaryAction.label}
                </Link>
              ) : (
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={secondaryAction.onClick}
                >
                  {secondaryAction.label}
                </Button>
              )
            ) : null}
          </div>
        )}

        {children}

        {media && mediaPosition === "below" ? (
          <div className="mt-ds-xl w-full max-w-[820px] [&_img]:mx-auto [&_img]:shadow-[var(--shadow-ds-product)]">
            {media}
          </div>
        ) : null}
      </div>
    </section>
  );
}
