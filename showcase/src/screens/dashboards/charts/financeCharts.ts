import type { PacesChartBuilder } from "../parts/PacesChart";
import { financialOverviewBuilder, sparklineAreaBuilder } from "./sharedCharts";

export const FINANCE_SPARKLINE_HEIGHT = 51;
export const FINANCIAL_OVERVIEW_HEIGHT = 376;

export const buildFinanceSparkline: PacesChartBuilder = sparklineAreaBuilder(FINANCE_SPARKLINE_HEIGHT, (c) => c.primary);

export const buildFinanceOverview: PacesChartBuilder = financialOverviewBuilder(FINANCIAL_OVERVIEW_HEIGHT, (c) => [
  c.primary,
  c.gamma,
  c.gray,
  c.secondary,
]);
