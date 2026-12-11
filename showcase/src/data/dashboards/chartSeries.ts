/** Séries determinísticas dos gráficos (valores copiados das opções originais do tema Paces). */

export const MONTHS: readonly string[] = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export type NamedSeries = {
  name: string;
  data: number[];
};

export type TypedSeries = NamedSeries & {
  type: "area" | "line" | "bar";
};

/** Donut "Total Sales" do dashboard Ecommerce e do widgets-charts. */
export const TOTAL_SALES_SERIES: number[] = [44, 55, 41];
export const TOTAL_SALES_LABELS: string[] = ["Direct", "Affiliate", "Sponsored"];

/** Sales Report: receita (área) e pedidos (linha), 25 pontos. */
export const SALES_REPORT_SERIES: TypedSeries[] = [
  {
    name: "Total Revenue",
    type: "area",
    data: [21, 21, 21, 35, 35, 35, 44, 44, 44, 54, 54, 54, 48, 48, 76, 76, 95, 95, 76, 76, 32, 32, 46, 48, 48],
  },
  {
    name: "Orders",
    type: "line",
    data: [40, 40, 40, 50, 50, 35, 27, 27, 27, 15, 15, 27, 27, 36, 36, 33, 33, 34, 35, 33, 50, 50, 55, 55, 55],
  },
];

/** Financial Overview: duas colunas, uma área e uma linha tracejada. */
export const FINANCIAL_OVERVIEW_SERIES: TypedSeries[] = [
  {
    name: "Total Income",
    type: "bar",
    data: [89.25, 98.58, 68.74, 108.87, 77.54, 84.03, 51.24, 28.57, 92.57, 42.36, 88.51, 36.57],
  },
  {
    name: "Total Expenses",
    type: "bar",
    data: [22.25, 24.58, 36.74, 22.87, 19.54, 25.03, 29.24, 10.57, 24.57, 35.36, 20.51, 17.57],
  },
  { name: "Investments", type: "area", data: [34, 65, 46, 68, 49, 61, 42, 44, 78, 52, 63, 67] },
  { name: "Savings", type: "line", data: [8, 12, 7, 17, 21, 11, 5, 9, 7, 29, 12, 35] },
];

/** Project Status (radialBar com 4 anéis). */
export const PROJECT_STATUS_SERIES: number[] = [44, 55, 67, 22];
export const PROJECT_STATUS_LABELS: string[] = ["Completed", "In Progress", "Yet to Start", "Cancelled"];

/** Projects Overview (área + linha + 2 colunas). */
export const PROJECT_OVERVIEW_SERIES: TypedSeries[] = [
  { name: "Project Revenue", type: "area", data: [30, 35, 40, 45, 50, 58, 62, 68, 72, 78, 80, 70] },
  { name: "Project Orders", type: "line", data: [20, 24, 28, 30, 33, 35, 38, 40, 42, 45, 48, 50] },
  { name: "Project Users", type: "bar", data: [15, 18, 22, 25, 28, 30, 35, 38, 40, 45, 48, 50] },
  { name: "Active Projects Count", type: "bar", data: [10, 12, 15, 18, 20, 24, 26, 28, 30, 35, 38, 40] },
];

/** Sparklines com onze pontos reutilizadas em CRM, Finance e widgets-charts. */
export const LEADS_SPARKLINE: number[] = [25, 28, 32, 38, 43, 55, 60, 48, 42, 51, 35];
export const DEALS_SPARKLINE: number[] = [32, 45, 38, 52, 47, 66, 70, 64, 78, 72, 81];
export const REVENUE_BARS_SPARKLINE: number[] = [47, 45, 74, 14, 56, 74, 14, 11, 7, 39, 82];

/** Séries determinísticas dos quatro cartões de tendência de widgets-charts (12 pontos). */
export const TREND_REVENUE_SERIES: number[] = [24, 61, 38, 77, 52, 88, 31, 69, 45, 92, 27, 64];
export const TREND_EXPENSES_SERIES: number[] = [58, 34, 71, 29, 83, 41, 66, 22, 79, 36, 62, 48];
export const TREND_PROFIT_SERIES: number[] = [43, 86, 35, 74, 28, 91, 53, 67, 39, 82, 47, 71];
export const TREND_CASH_FLOW_SERIES: number[] = [30, 72, 44, 95, 38, 63, 21, 80, 55, 34, 76, 49];
