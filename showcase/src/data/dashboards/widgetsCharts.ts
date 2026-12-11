import {
  TREND_CASH_FLOW_SERIES,
  TREND_EXPENSES_SERIES,
  TREND_PROFIT_SERIES,
  TREND_REVENUE_SERIES,
} from "./chartSeries";

export type TrendChart = "bars-primary" | "line-danger" | "bars-secondary" | "area-warning";

export type TrendCardData = {
  id: string;
  title: string;
  badge: { text: string; tone: "success" | "danger" | "primary" | "warning" };
  value: string;
  caption: string;
  chart: TrendChart;
  series: number[];
  /** Gráfico à esquerda do valor (Total Expenses e Cash Flow). */
  chartFirst: boolean;
};

export const TREND_CARDS: TrendCardData[] = [
  { id: "revenue", title: "Total Revenue", badge: { text: "+8.2%", tone: "success" }, value: "$1,240K", caption: "This Quarter", chart: "bars-primary", series: TREND_REVENUE_SERIES, chartFirst: false },
  { id: "expenses", title: "Total Expenses", badge: { text: "-2.1%", tone: "danger" }, value: "$840K", caption: "This Quarter", chart: "line-danger", series: TREND_EXPENSES_SERIES, chartFirst: true },
  { id: "profit", title: "Net Profit", badge: { text: "Stable", tone: "primary" }, value: "$400K", caption: "This Quarter", chart: "bars-secondary", series: TREND_PROFIT_SERIES, chartFirst: false },
  { id: "cash", title: "Cash Flow", badge: { text: "+5.6%", tone: "warning" }, value: "$720K", caption: "This Quarter", chart: "area-warning", series: TREND_CASH_FLOW_SERIES, chartFirst: true },
];

export const STORE_SALES_SERIES: number[] = [44, 55, 41];
export const STORE_SALES_LABELS: string[] = ["Direct", "Affiliate", "Sponsored"];

export const STORE_PAGES: { id: string; path: string; views: number; bounceRate: string }[] = [
  { id: "analytics", path: "/spark/dashboard-analytics", views: 25, bounceRate: "87.5%" },
  { id: "crm", path: "/spark/dashboard-crm", views: 15, bounceRate: "21.48%" },
  { id: "legacy", path: "/ubold/dashboard", views: 10, bounceRate: "63.59%" },
];
