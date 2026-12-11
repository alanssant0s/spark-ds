import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type LabeledValueProps = {
  label: ReactNode;
  children: ReactNode;
  /** Destaca o valor (nome do projeto/tarefa). */
  strong?: boolean;
  className?: string;
};

/** Par "rótulo cinza + valor" usado nas linhas de lista do Spark. */
export function LabeledValue({ label, children, strong = false, className }: LabeledValueProps) {
  return (
    <div className={cn("shrink-0 font-ds-text text-ds-caption", className)}>
      <p className="mb-0.5 text-ds-fine-print text-ds-ink-muted-48">{label}</p>
      <div className={cn("text-ds-ink", strong && "font-semibold")}>{children}</div>
    </div>
  );
}
