import type { ReactNode } from "react";
import { cn } from "@ds";
import { HEADING_INK_CLASS } from "./typography";

export type HighlightProps = {
  tone?: "primary" | "warning";
  children: ReactNode;
};

/** Trecho destacado dentro de um título (texto colorido ou marca-texto suave). */
export function Highlight({ tone = "primary", children }: HighlightProps) {
  return (
    <span
      className={cn(
        tone === "primary" && "text-ds-primary",
        tone === "warning" && "rounded-ds-xs bg-ds-warning/15 px-1.5 py-1 text-ds-warning",
      )}
    >
      {children}
    </span>
  );
}

export type SectionHeadingProps = {
  eyebrow?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Título centralizado das seções (About us, Contact us). */
export function SectionHeading({ eyebrow, children, className }: SectionHeadingProps) {
  return (
    <div className={cn("text-center", className)}>
      {eyebrow ? <span className="inline-block text-ds-body text-ds-ink-muted-48">{eyebrow}</span> : null}
      <h3 className={cn("font-bold", HEADING_INK_CLASS, eyebrow ? "mt-5 text-2xl" : "text-xl")}>{children}</h3>
    </div>
  );
}
