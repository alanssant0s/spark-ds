import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type GridColumns = 1 | 2 | 3 | 6;

/** Colunas só a partir de `xl`, como no Paces (`grid-cols-1 xl:grid-cols-N`). */
const columnsClass: Record<GridColumns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 xl:grid-cols-2",
  3: "grid-cols-1 xl:grid-cols-3",
  6: "grid-cols-1 xl:grid-cols-6",
};

export type CardGridProps = {
  columns: GridColumns;
  className?: string;
  children: ReactNode;
};

/** Grade de cartões do catálogo. `items-start`: cada cartão tem a altura do seu conteúdo. */
export function CardGrid({ columns, className, children }: CardGridProps) {
  return <div className={cn("grid items-start gap-5", columnsClass[columns], className)}>{children}</div>;
}

/** Coluna de cartões empilhados (`flex flex-col gap-base` do Paces). */
export function CardColumn({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex min-w-0 flex-col gap-5", className)}>{children}</div>;
}
