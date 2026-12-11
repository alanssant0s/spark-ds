import { Badge, Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { AiMetric } from "@/data/dashboards/statistics";

/** Métrica de IA: valor com ícone, variação e meta com selo de status. */
export function AiMetricCard({ metric }: { metric: AiMetric }) {
  const up = metric.change.direction === "up";
  return (
    <Card className="h-full">
      <div className="grid grid-cols-2 items-center gap-y-3">
        <h5 className="font-ds-text text-ds-caption font-medium text-ds-ink-muted-48 uppercase">{metric.label}</h5>
        <p className="text-end font-ds-text text-ds-caption text-ds-ink-muted-48">{metric.targetLabel}</p>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-ds-surface-pearl text-xl text-ds-ink">
            <Icon name={metric.icon} />
          </span>
          <h3 className="font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{metric.value}</h3>
        </div>
        <h5 className="text-end font-ds-text text-ds-caption font-semibold text-ds-ink">{metric.target}</h5>
        <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">
          <span className={cn("inline-flex items-center gap-1", up ? "text-ds-success" : "text-ds-danger")}>
            {metric.change.text}
            <Icon name={up ? "tabler:trending-up" : "tabler:trending-down"} />
          </span>
          <span className="block">{metric.change.caption}</span>
        </p>
        <div className="text-end">
          <Badge tone={metric.badge.tone}>
            {metric.badge.text}
            <Icon name={metric.badge.icon} className="ms-1" />
          </Badge>
        </div>
      </div>
    </Card>
  );
}
