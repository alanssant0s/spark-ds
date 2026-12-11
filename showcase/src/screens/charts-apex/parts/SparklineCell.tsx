import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

/** Largura fixa das miniaturas na tabela (o `ApexChart` ocupa 100% do contêiner). */
const SPARKLINE_WIDTH_CLASS = "w-36";
const SPARKLINE_BAR_WIDTH_CLASS = "w-24";

/** Gráfico em miniatura dentro de uma célula; barras são mais estreitas que linhas. */
export function SparklineCell({ spec }: { spec: ChartSpec }) {
  const widthClass = spec.type === "bar" ? SPARKLINE_BAR_WIDTH_CLASS : SPARKLINE_WIDTH_CLASS;
  return (
    <div className={widthClass}>
      <ChartView spec={spec} />
    </div>
  );
}
