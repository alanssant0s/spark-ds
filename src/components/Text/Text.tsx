import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TextVariant =
  | "hero-display"
  | "display-lg"
  | "display-md"
  | "lead"
  | "lead-airy"
  | "tagline"
  | "body-strong"
  | "body"
  | "dense-link"
  | "caption"
  | "caption-strong"
  | "fine-print"
  | "micro-legal"
  | "nav-link";

export type TextTone = "ink" | "on-dark" | "muted" | "muted-80" | "muted-48" | "primary" | "primary-on-dark";

export type TextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  variant?: TextVariant;
  tone?: TextTone;
  children: ReactNode;
};

const variantClass: Record<TextVariant, string> = {
  "hero-display":
    "font-ds-display text-ds-hero-display font-semibold leading-[1.07] tracking-[-0.28px]",
  "display-lg":
    "font-ds-display text-ds-display-lg font-semibold leading-[1.1] tracking-normal",
  "display-md":
    "font-ds-text text-ds-display-md font-semibold leading-[1.47] tracking-[-0.374px]",
  lead: "font-ds-display text-ds-lead font-normal leading-[1.14] tracking-[0.196px]",
  "lead-airy":
    "font-ds-text text-ds-lead-airy font-light leading-[1.5] tracking-normal",
  tagline:
    "font-ds-display text-ds-tagline font-semibold leading-[1.19] tracking-[0.231px]",
  "body-strong":
    "font-ds-text text-ds-body-strong font-semibold leading-[1.24] tracking-[-0.374px]",
  body: "font-ds-text text-ds-body font-normal leading-[1.47] tracking-[-0.374px]",
  "dense-link":
    "font-ds-text text-ds-dense-link font-normal leading-[2.41] tracking-normal",
  caption:
    "font-ds-text text-ds-caption font-normal leading-[1.43] tracking-[-0.224px]",
  "caption-strong":
    "font-ds-text text-ds-caption-strong font-semibold leading-[1.29] tracking-[-0.224px]",
  "fine-print":
    "font-ds-text text-ds-fine-print font-normal leading-none tracking-[-0.12px]",
  "micro-legal":
    "font-ds-text text-ds-micro-legal font-normal leading-[1.3] tracking-[-0.08px]",
  "nav-link":
    "font-ds-text text-ds-nav-link font-normal leading-none tracking-[-0.12px]",
};

const toneClass: Record<TextTone, string> = {
  ink: "text-ds-ink",
  "on-dark": "text-ds-on-dark",
  muted: "text-ds-body-muted",
  "muted-80": "text-ds-ink-muted-80",
  "muted-48": "text-ds-ink-muted-48",
  primary: "text-ds-primary",
  "primary-on-dark": "text-ds-primary-on-dark",
};

const defaultElement: Partial<Record<TextVariant, ElementType>> = {
  "hero-display": "h1",
  "display-lg": "h2",
  "display-md": "h3",
  lead: "p",
  "lead-airy": "p",
  tagline: "p",
  body: "p",
  "body-strong": "strong",
  "fine-print": "small",
  "micro-legal": "small",
};

export function Text({
  as,
  variant = "body",
  tone = "ink",
  className,
  children,
  ...props
}: TextProps) {
  const Component = as ?? defaultElement[variant] ?? "p";

  return (
    <Component
      className={cn(variantClass[variant], toneClass[tone], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
