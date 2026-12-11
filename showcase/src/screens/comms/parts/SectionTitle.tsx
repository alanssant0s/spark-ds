import type { ReactNode } from "react";

/** Título de bloco lateral em caixa-alta (`h5 font-bold uppercase`). */
export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h5 className={["mb-5 text-ds-body font-bold uppercase text-ds-ink", className].filter(Boolean).join(" ")}>
      {children}
    </h5>
  );
}
