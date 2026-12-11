/** Linhas da tabela do `charts-apex-sparklines`; `chartId`/`volumeId` ligam cada célula ao seu gráfico. */
export type SparklineRow = {
  totalValue: string;
  percentage: string;
  trendId: string;
  volumeId: string;
};

export const sparklineRows: readonly SparklineRow[] = [
  { totalValue: "$32,554", percentage: "15%", trendId: "chart1", volumeId: "chart5" },
  { totalValue: "$23,533", percentage: "7%", trendId: "chart2", volumeId: "chart6" },
  { totalValue: "$54,276", percentage: "9%", trendId: "chart3", volumeId: "chart7" },
  { totalValue: "$11,533", percentage: "2%", trendId: "chart4", volumeId: "chart8" },
];
