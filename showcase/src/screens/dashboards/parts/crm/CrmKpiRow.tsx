import type { ReactNode } from "react";
import { CRM_KPIS, QUALIFIED_LEADS_PERCENT, type CrmKpi } from "@/data/dashboards/crm";
import { DEALS_SPARKLINE, LEADS_SPARKLINE, REVENUE_BARS_SPARKLINE } from "@/data/dashboards/chartSeries";
import {
  CRM_BARS_HEIGHT,
  CRM_SPARKLINE_HEIGHT,
  QUALIFIED_RADIAL_SIZE,
  buildCrmAreaSparkline,
  buildCrmBarsSparkline,
  buildQualifiedRadial,
} from "../../charts/crmCharts";
import { PacesChart } from "../PacesChart";
import { CrmKpiCard, type CrmKpiVariant } from "./CrmKpiCard";

const CHART_WIDTH_CLASS = "w-full max-w-36";

function renderChart(kpi: CrmKpi): ReactNode {
  switch (kpi.chart) {
    case "radial":
      return (
        <PacesChart type="radialBar" series={[QUALIFIED_LEADS_PERCENT]} height={QUALIFIED_RADIAL_SIZE} build={buildQualifiedRadial} />
      );
    case "bars":
      return (
        <div className={CHART_WIDTH_CLASS}>
          <PacesChart type="bar" series={[{ name: "Revenue", data: REVENUE_BARS_SPARKLINE }]} height={CRM_BARS_HEIGHT} build={buildCrmBarsSparkline} />
        </div>
      );
    case "area":
      return (
        <div className={CHART_WIDTH_CLASS}>
          <PacesChart
            type="area"
            series={[{ name: kpi.label, data: kpi.id === "leads" ? LEADS_SPARKLINE : DEALS_SPARKLINE }]}
            height={CRM_SPARKLINE_HEIGHT}
            build={buildCrmAreaSparkline}
          />
        </div>
      );
  }
}

/** Linha com os 4 KPIs do CRM. */
export function CrmKpiRow({ variant = "crm" }: { variant?: CrmKpiVariant }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {CRM_KPIS.map((kpi) => (
        <CrmKpiCard key={kpi.id} kpi={kpi} chart={renderChart(kpi)} variant={variant} />
      ))}
    </div>
  );
}
