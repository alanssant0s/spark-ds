import {
  AI_METRICS,
  DEAL_STATS,
  DUOTONE_STATS,
  HERO_STATS,
  ICON_STATS,
  PROGRESS_STATS,
  STRIP_KPIS,
  SUBSCRIPTION_STATS,
} from "@/data/dashboards/statistics";
import { Card } from "@ds";
import { KpiStripCell } from "./parts/KpiStripCell";
import { AiMetricCard } from "./parts/statistics/AiMetricCard";
import { DealStatCard } from "./parts/statistics/DealStatCard";
import { DuotoneStatCard } from "./parts/statistics/DuotoneStatCard";
import { HeroStatCard } from "./parts/statistics/HeroStatCard";
import { IconStatCard } from "./parts/statistics/IconStatCard";
import { ProgressStatCard } from "./parts/statistics/ProgressStatCard";
import { SubscriptionStatCard } from "./parts/statistics/SubscriptionStatCard";

const GRID_FOUR = "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4";

/** Widgets → Statistics (`widgets-statistics`): oito faixas de cartões de estatística. */
export default function StatisticsScreen() {
  return (
    <div className="space-y-5">
      <div className={GRID_FOUR}>
        {HERO_STATS.map((stat) => (
          <HeroStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <Card flush>
        <div className="grid grid-cols-1 items-center divide-ds-hairline text-center md:grid-cols-3 xl:grid-cols-5 xl:divide-x xl:divide-dashed">
          {STRIP_KPIS.map((kpi) => (
            <KpiStripCell key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </Card>

      <div className={GRID_FOUR}>
        {PROGRESS_STATS.map((stat) => (
          <ProgressStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className={GRID_FOUR}>
        {ICON_STATS.map((stat) => (
          <IconStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 xl:grid-cols-5">
        {DEAL_STATS.map((stat) => (
          <DealStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className={GRID_FOUR}>
        {AI_METRICS.map((metric) => (
          <AiMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-6">
        {DUOTONE_STATS.map((stat) => (
          <DuotoneStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className={GRID_FOUR}>
        {SUBSCRIPTION_STATS.map((stat) => (
          <SubscriptionStatCard key={stat.id} stat={stat} />
        ))}
      </div>
    </div>
  );
}
