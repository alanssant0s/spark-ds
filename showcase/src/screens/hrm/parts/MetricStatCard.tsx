import { Card, Text } from "@ds";
import { Icon } from "@/components/Icon";
import type { MetricStat, MetricTrend } from "@/data/hrm/stats";

const TREND_ICON: Record<Exclude<MetricTrend, "flat">, { name: string; className: string }> = {
  up: { name: "tabler:arrow-up", className: "text-ds-success" },
  down: { name: "tabler:arrow-down", className: "text-ds-danger" },
};

/** Cartão de KPI do Paces: círculo com ícone, valor + variação nas pontas e legenda. */
export function MetricStatCard({ stat }: { stat: MetricStat }) {
  const trend = stat.trend === "flat" ? null : TREND_ICON[stat.trend];
  return (
    <Card>
      <div className="flex items-start gap-5">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ds-surface-pearl text-ds-ink">
          <Icon name={stat.icon} className="size-5" />
        </span>
        <div className="min-w-0 grow">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h5 className="font-ds-secondary text-lg font-medium leading-normal text-ds-ink">
              {stat.value}
              {stat.unit ? (
                <small className="ml-1 font-ds-text text-ds-fine-print font-normal">{stat.unit}</small>
              ) : null}
            </h5>
            <span className="inline-flex items-center gap-0.5 font-ds-text text-ds-body text-ds-ink">
              {stat.delta}
              {trend ? <Icon name={trend.name} className={trend.className} /> : null}
            </span>
          </div>
          <Text variant="body" tone="muted-48" as="p">
            {stat.label}
          </Text>
        </div>
      </div>
    </Card>
  );
}

/** Grade responsiva de cinco KPIs (`md:2`, `lg:5`) usada em Attendance e Leaves. */
export function MetricStatRow({ stats }: { stats: MetricStat[] }) {
  return (
    <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <MetricStatCard key={stat.label} stat={stat} />
      ))}
    </div>
  );
}
