import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { SALES_REPORT_SERIES } from "@/data/dashboards/chartSeries";
import { SALES_PERIOD_TABS, SALES_SUMMARY, type SalesPeriod } from "@/data/dashboards/ecommerce";
import { SALES_REPORT_HEIGHT, buildEcommerceSalesReport } from "../../charts/ecommerceCharts";
import { HeaderTabs } from "../HeaderTabs";
import { PacesChart, type PacesChartBuilder } from "../PacesChart";

const PERIOD_ITEMS = SALES_PERIOD_TABS.map((tab) => ({ id: tab.id, label: tab.label }));

export type SalesReportCardProps = {
  height?: number;
  build?: PacesChartBuilder;
};

/** Relatório de vendas: abas de período, três totais e gráfico de receita x pedidos. */
export function SalesReportCard({ height = SALES_REPORT_HEIGHT, build = buildEcommerceSalesReport }: SalesReportCardProps) {
  const [period, setPeriod] = useState<SalesPeriod>("month");
  return (
    <Card
      title={
        <>
          Sales Report <span className="text-ds-caption font-normal text-ds-ink-muted-48">(25822 Orders)</span>
        </>
      }
      actions={<HeaderTabs label="Sales period" items={PERIOD_ITEMS} value={period} onChange={(id) => setPeriod(id as SalesPeriod)} />}
      flush
    >
      <div className="grid grid-cols-2 border-b border-dashed border-ds-hairline bg-ds-canvas-parchment/40 text-center md:grid-cols-3 md:gap-5">
        {SALES_SUMMARY.map((item) => (
          <div key={item.id}>
            <p className="mt-5 mb-1.25 font-ds-text text-ds-ink-muted-48">{item.label}</p>
            <h4 className="mb-4 flex items-center justify-center font-ds-secondary text-lg leading-normal font-medium text-ds-ink">
              <Icon name={item.icon} className="me-2 text-ds-success" />
              {item.value}
            </h4>
          </div>
        ))}
      </div>
      <div className="relative p-5 pt-1.25">
        <div className="absolute start-[8%] z-10 hidden max-w-87.5 p-5 md:block">
          <h5 className="mb-2 font-ds-secondary text-sm font-medium text-ds-ink">Today&apos;s Earning: $8,975.30</h5>
          <p className="mt-2 font-ds-text text-ds-caption text-ds-ink-muted-48">
            Property PS007 is not receiving hits. Either your site is not receiving any sessions.
          </p>
        </div>
        <PacesChart type="line" series={SALES_REPORT_SERIES} height={height} build={build} />
      </div>
    </Card>
  );
}
