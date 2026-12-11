import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { FINANCIAL_OVERVIEW_SERIES } from "@/data/dashboards/chartSeries";
import { OVERVIEW_MENU, OVERVIEW_TOTALS } from "@/data/dashboards/finance";
import { FINANCIAL_OVERVIEW_HEIGHT, buildFinanceOverview } from "../../charts/financeCharts";
import { CardMenu } from "../CardMenu";
import { SparkChart, type SparkChartBuilder } from "../SparkChart";
import { TEXT_TONE } from "../tones";

export type FinancialOverviewCardProps = {
  height?: number;
  build?: SparkChartBuilder;
};

/** "Financial Overview": totais no topo e gráfico combinado de colunas, área e linha. */
export function FinancialOverviewCard({ height = FINANCIAL_OVERVIEW_HEIGHT, build = buildFinanceOverview }: FinancialOverviewCardProps) {
  return (
    <Card className="h-full" title="Financial Overview" actions={<CardMenu items={OVERVIEW_MENU} />} flush>
      <div className="grid grid-cols-2 gap-5 bg-ds-canvas-parchment/50 text-center md:grid-cols-4">
        {OVERVIEW_TOTALS.map((total) => (
          <div key={total.id} className="py-5">
            <p className="mb-1 font-ds-text text-ds-caption text-ds-ink-muted-48">{total.label}</p>
            <h4 className="flex items-center justify-center gap-1.5 font-ds-text text-ds-body-strong font-semibold text-ds-ink">
              <Icon name={total.icon} className={TEXT_TONE[total.tone]} />
              {total.value}
            </h4>
          </div>
        ))}
      </div>
      <div className="p-2.5">
        <SparkChart type="line" series={FINANCIAL_OVERVIEW_SERIES} height={height} build={build} />
      </div>
    </Card>
  );
}
