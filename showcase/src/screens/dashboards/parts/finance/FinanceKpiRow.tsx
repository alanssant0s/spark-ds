import { Badge, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { FINANCE_KPIS, type FinanceKpi } from "@/data/dashboards/finance";
import { FINANCE_SPARKLINE_HEIGHT, buildFinanceSparkline } from "../../charts/financeCharts";
import { SparkChart } from "../SparkChart";
import { TEXT_TONE } from "../tones";

function FinanceKpiCard({ kpi }: { kpi: FinanceKpi }) {
  const up = kpi.delta.direction === "up";
  return (
    <Card className="h-full">
      <Icon name={kpi.icon} className={`block text-4xl ${TEXT_TONE[kpi.tone]}`} />
      <h3 className="mt-5 mb-1.25 font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{kpi.value}</h3>
      <p className="mb-4 text-sm text-ds-ink-muted-48">{kpi.label}</p>
      <Badge tone={up ? "success" : "danger"} className="py-0! text-xs! leading-normal!">
        <Icon name={up ? "tabler:arrow-badge-up" : "tabler:arrow-badge-down"} className="inline-block align-middle" />
        {kpi.delta.value}
      </Badge>
      <div className="mt-5">
        <SparkChart
          type="area"
          series={[{ name: kpi.label, data: kpi.series }]}
          height={FINANCE_SPARKLINE_HEIGHT}
          build={buildFinanceSparkline}
        />
      </div>
    </Card>
  );
}

/** Quatro KPIs (income, expenses, investments, savings) com sparkline. */
export function FinanceKpiRow() {
  return (
    <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {FINANCE_KPIS.map((kpi) => (
        <FinanceKpiCard key={kpi.id} kpi={kpi} />
      ))}
    </div>
  );
}
