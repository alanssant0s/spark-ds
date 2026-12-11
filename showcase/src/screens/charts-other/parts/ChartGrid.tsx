import type { ReactNode } from "react";

/** Variações de grade usadas nas páginas de gráficos do Spark. */
export type ChartGridLayout = "two-columns-xl" | "two-columns" | "single";

const GRID_CLASSES: Record<ChartGridLayout, string> = {
  /** `grid xl:grid-cols-2 gap-base`: uma coluna abaixo de `xl`. */
  "two-columns-xl": "grid grid-cols-1 gap-5 xl:grid-cols-2",
  /** `grid grid-cols-2 gap-base`: duas colunas sempre. */
  "two-columns": "grid grid-cols-2 gap-5",
  /** `space-y-5`: cartões empilhados. */
  single: "flex flex-col gap-5",
};

type ChartGridProps = {
  layout?: ChartGridLayout;
  children: ReactNode;
};

/** Grade que acomoda os cartões de gráfico. */
export function ChartGrid({ layout = "two-columns-xl", children }: ChartGridProps) {
  return <div className={GRID_CLASSES[layout]}>{children}</div>;
}
