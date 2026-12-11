import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { SOLID_BG, type Tone } from "./tones";

export type PromoBannerProps = {
  title: string;
  text: string;
  tone: Tone;
  children?: ReactNode;
  className?: string;
};

/** Banner em degradê com título, texto e ações (Investment Growth, Revenue Overview...). */
export function PromoBanner({ title, text, tone, children, className }: PromoBannerProps) {
  return (
    <section className={cn("rounded-ds-xs bg-linear-to-b from-white/30 to-white/0 p-5", SOLID_BG[tone], className)}>
      <h4 className="mb-2 font-ds-secondary text-lg leading-normal font-medium">{title}</h4>
      <p className="mb-4 text-sm text-white/75">{text}</p>
      {children}
    </section>
  );
}
