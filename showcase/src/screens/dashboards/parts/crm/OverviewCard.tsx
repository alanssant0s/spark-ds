import { useState } from "react";
import { Badge, Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { DASH_REVENUE_SERIES, OVERVIEW_METRICS, OVERVIEW_RANGES, type OverviewMetric } from "@/data/dashboards/crm";
import { DASH_REVENUE_HEIGHT, buildDashRevenue } from "../../charts/crmCharts";
import { cn } from "@ds/lib/cn";
import { PacesChart } from "../PacesChart";
import { TEXT_TONE } from "../tones";

const DEFAULT_RANGE = "1y";
const METRIC_ICON_TONE = TEXT_TONE;

function MetricRow({ metric }: { metric: OverviewMetric }) {
  const { badge } = metric;
  return (
    <div>
      <p className="mb-1.25 text-ds-ink-muted-48">{metric.label}</p>
      <h4 className="mb-2.5 font-ds-secondary leading-normal font-medium text-ds-ink">
        <Icon name={metric.icon} className={cn("me-1.25 inline-block align-middle text-lg", METRIC_ICON_TONE[metric.iconTone])} />
        <span className="text-lg">{metric.value}</span>
      </h4>
      <Badge tone={badge.tone} className="py-0! text-xs!">
        {badge.icon ? <Icon name={badge.icon} /> : null}
        {badge.text}
      </Badge>
    </div>
  );
}

/** "Overview (Current Year)": métricas à esquerda e gráfico combinado (área, linha e barras). */
export function OverviewCard() {
  const [range, setRange] = useState(DEFAULT_RANGE);
  return (
    <Card
      className="h-full"
      title={
        <>
          Overview <span className="text-sm font-normal text-ds-ink-muted-48">(Current Year)</span>
        </>
      }
      actions={
        <div className="flex gap-2">
          {OVERVIEW_RANGES.map((option) => (
            <Button
              key={option.id}
              size="sm"
              variant="pearl"
              className={option.id === range ? "bg-ds-surface-pearl/60!" : undefined}
              aria-pressed={option.id === range}
              onClick={() => setRange(option.id)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-1">
          <div role="alert" className="mb-5 flex items-center gap-2.5 rounded-ds-xs bg-ds-warning/15 px-4 py-3 text-ds-warning">
            <Icon name="tabler:database" className="size-7 shrink-0" />
            <div>
              We regret to inform you that our server is down. <strong className="font-bold">Refresh</strong>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {OVERVIEW_METRICS.map((metric) => (
              <MetricRow key={metric.id} metric={metric} />
            ))}
          </div>
          <Button className="mt-5">
            <Icon name="tabler:refresh" /> Refresh Data
          </Button>
        </div>
        <div className="xl:col-span-2">
          <PacesChart type="line" series={DASH_REVENUE_SERIES} height={DASH_REVENUE_HEIGHT} build={buildDashRevenue} />
        </div>
      </div>
    </Card>
  );
}
