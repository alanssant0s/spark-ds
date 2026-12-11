import { Card } from "@ds";
import { PROJECT_OVERVIEW_SERIES } from "@/data/dashboards/chartSeries";
import { PERFORMANCE_MENU, PERFORMANCE_TOTALS } from "@/data/dashboards/projects";
import { PROJECT_OVERVIEW_HEIGHT, buildProjectOverview } from "../../charts/projectsCharts";
import { CardMenu } from "../CardMenu";
import { SparkChart } from "../SparkChart";

/** "Projects Performance Overview": totais em caixas tracejadas e gráfico combinado. */
export function PerformanceOverviewCard() {
  return (
    <Card className="h-full" title="Projects Performance Overview" actions={<CardMenu items={PERFORMANCE_MENU} />}>
      <div className="mb-5 grid grid-cols-2 gap-2.5 text-center md:grid-cols-4">
        {PERFORMANCE_TOTALS.map((total) => (
          <div key={total.id} className="rounded-ds-xs border border-dashed border-ds-hairline bg-ds-surface-pearl/20 p-2.5">
            <h4 className="mb-2 font-ds-secondary text-lg leading-normal font-medium text-ds-ink">{total.value}</h4>
            <p className="text-sm text-ds-ink-muted-48">{total.label}</p>
          </div>
        ))}
      </div>
      <SparkChart type="line" series={PROJECT_OVERVIEW_SERIES} height={PROJECT_OVERVIEW_HEIGHT} build={buildProjectOverview} />
    </Card>
  );
}
