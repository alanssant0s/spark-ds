import type { ReactNode } from "react";
import { cn } from "@ds";

/** Largura e respiro horizontal compartilhados por todas as seções. */
export const LANDING_CONTAINER = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Seção com o espaçamento vertical padrão da landing. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 md:py-24", className)}>
      <div className={LANDING_CONTAINER}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="font-ds-text text-ds-caption font-bold uppercase tracking-widest text-ds-primary">{eyebrow}</p>
      <h2 className="mt-3 font-ds-secondary text-3xl font-bold leading-tight text-ds-ink md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 font-ds-text text-lg leading-relaxed text-ds-ink-muted-80">{description}</p>
      ) : null}
    </div>
  );
}
