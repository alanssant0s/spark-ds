import type { SparkChartBuilder } from "../parts/SparkChart";
import { financialOverviewBuilder, sparklineAreaBuilder } from "./sharedCharts";

export const FINANCE_SPARKLINE_HEIGHT = 51;
export const FINANCIAL_OVERVIEW_HEIGHT = 376;

export const buildFinanceSparkline: SparkChartBuilder = sparklineAreaBuilder(FINANCE_SPARKLINE_HEIGHT, (c) => c.primary);

export const buildFinanceOverview: SparkChartBuilder = financialOverviewBuilder(FINANCIAL_OVERVIEW_HEIGHT, (c) => [
  c.primary,
  c.gamma,
  c.gray,
  c.secondary,
]);
