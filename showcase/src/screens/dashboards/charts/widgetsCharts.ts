import type { SparkChartBuilder } from "../parts/SparkChart";
import { donutBuilder, financialOverviewBuilder, salesReportBuilder, sparklineAreaBuilder, sparklineBarBuilder, sparklineLineBuilder } from "./sharedCharts";

export const TREND_CHART_HEIGHT = 60;
export const STORE_SALES_HEIGHT = 204;
const STORE_SALES_NARROW_WIDTH = 160;
export const WIDGETS_SALES_REPORT_HEIGHT = 348;
export const WIDGETS_FINANCIAL_HEIGHT = 348;

export const buildTrendBarsPrimary: SparkChartBuilder = sparklineBarBuilder(TREND_CHART_HEIGHT, (c) => c.primary);
export const buildTrendLineDanger: SparkChartBuilder = sparklineLineBuilder(TREND_CHART_HEIGHT, (c) => c.beta);
export const buildTrendBarsSecondary: SparkChartBuilder = sparklineBarBuilder(TREND_CHART_HEIGHT, (c) => c.secondary);
export const buildTrendAreaWarning: SparkChartBuilder = sparklineAreaBuilder(TREND_CHART_HEIGHT, (c) => c.gamma);

export const buildStoreSalesDonut: SparkChartBuilder = donutBuilder({
  height: STORE_SALES_HEIGHT,
  narrowWidth: STORE_SALES_NARROW_WIDTH,
  labels: ["Direct", "Affiliate", "Sponsored"],
  colors: (c) => [c.primary, c.alpha, c.gray],
});

export const buildWidgetsSalesReport: SparkChartBuilder = salesReportBuilder(WIDGETS_SALES_REPORT_HEIGHT, (c) => c.gamma);

export const buildWidgetsFinancialOverview: SparkChartBuilder = financialOverviewBuilder(WIDGETS_FINANCIAL_HEIGHT, (c) => [
  c.secondary,
  c.alpha,
  c.delta,
  c.gamma,
]);
