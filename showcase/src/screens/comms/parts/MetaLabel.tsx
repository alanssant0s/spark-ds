import type { ReactNode } from "react";

/** Rótulo de campo em caixa-alta e cor suave (`h6 text-xs uppercase`). */
export function MetaLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h6 className={["mb-2 text-ds-fine-print uppercase text-ds-ink-muted-48", className].filter(Boolean).join(" ")}>
      {children}
    </h6>
  );
}
