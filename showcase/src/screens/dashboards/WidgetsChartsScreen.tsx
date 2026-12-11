import { TREND_CARDS } from "@/data/dashboards/widgetsCharts";
import {
  WIDGETS_FINANCIAL_HEIGHT,
  WIDGETS_SALES_REPORT_HEIGHT,
  buildWidgetsFinancialOverview,
  buildWidgetsSalesReport,
} from "./charts/widgetsCharts";
import { SalesReportCard } from "./parts/ecommerce/SalesReportCard";
import { CrmKpiRow } from "./parts/crm/CrmKpiRow";
import { FinancialOverviewCard } from "./parts/finance/FinancialOverviewCard";
import { PerformanceOverviewCard } from "./parts/projects/PerformanceOverviewCard";
import { StatusBreakdownCard } from "./parts/projects/StatusBreakdownCard";
import { StorePerformanceAnalyticsCard } from "./parts/widgets/StorePerformanceAnalyticsCard";
import { TrendCard } from "./parts/widgets/TrendCard";

/** Widgets → Charts (`widgets-charts`): KPIs com miniaturas e os gráficos principais dos dashboards. */
export default function WidgetsChartsScreen() {
  return (
    <div className="space-y-5">
      <CrmKpiRow variant="charts" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {TREND_CARDS.map((card) => (
          <TrendCard key={card.id} card={card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <StatusBreakdownCard />
        <div className="xl:col-span-2">
          <PerformanceOverviewCard />
        </div>
        <StorePerformanceAnalyticsCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SalesReportCard height={WIDGETS_SALES_REPORT_HEIGHT} build={buildWidgetsSalesReport} />
        <FinancialOverviewCard height={WIDGETS_FINANCIAL_HEIGHT} build={buildWidgetsFinancialOverview} />
      </div>
    </div>
  );
}
