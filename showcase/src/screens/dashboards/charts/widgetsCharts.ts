import type { PacesChartBuilder } from "../parts/PacesChart";
import { donutBuilder, financialOverviewBuilder, salesReportBuilder, sparklineAreaBuilder, sparklineBarBuilder, sparklineLineBuilder } from "./sharedCharts";

export const TREND_CHART_HEIGHT = 60;
export const STORE_SALES_HEIGHT = 204;
const STORE_SALES_NARROW_WIDTH = 160;
export const WIDGETS_SALES_REPORT_HEIGHT = 348;
export const WIDGETS_FINANCIAL_HEIGHT = 348;

export const buildTrendBarsPrimary: PacesChartBuilder = sparklineBarBuilder(TREND_CHART_HEIGHT, (c) => c.primary);
export const buildTrendLineDanger: PacesChartBuilder = sparklineLineBuilder(TREND_CHART_HEIGHT, (c) => c.beta);
export const buildTrendBarsSecondary: PacesChartBuilder = sparklineBarBuilder(TREND_CHART_HEIGHT, (c) => c.secondary);
export const buildTrendAreaWarning: PacesChartBuilder = sparklineAreaBuilder(TREND_CHART_HEIGHT, (c) => c.gamma);

export const buildStoreSalesDonut: PacesChartBuilder = donutBuilder({
  height: STORE_SALES_HEIGHT,
  narrowWidth: STORE_SALES_NARROW_WIDTH,
  labels: ["Direct", "Affiliate", "Sponsored"],
  colors: (c) => [c.primary, c.alpha, c.gray],
});

export const buildWidgetsSalesReport: PacesChartBuilder = salesReportBuilder(WIDGETS_SALES_REPORT_HEIGHT, (c) => c.gamma);

export const buildWidgetsFinancialOverview: PacesChartBuilder = financialOverviewBuilder(WIDGETS_FINANCIAL_HEIGHT, (c) => [
  c.secondary,
  c.alpha,
  c.delta,
  c.gamma,
]);
