import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { DealStat } from "@/data/dashboards/statistics";
import { FILL_BG, TINT_20 } from "../tones";

/** Ícone neutro, valor com variação, rótulo e trilho de progresso tingido. */
export function DealStatCard({ stat }: { stat: DealStat }) {
  return (
    <Card className="h-full">
      <div className="flex gap-5">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ds-surface-pearl text-xl text-ds-ink">
          <Icon name={stat.icon} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-1 font-ds-text">
            <h5 className="font-ds-secondary text-lg leading-normal font-medium text-ds-ink">
              {stat.value}
              {stat.unit ? <span className="ms-1 text-ds-fine-print">{stat.unit}</span> : null}
            </h5>
            <span className="inline-flex items-center gap-0.5 text-ds-caption text-ds-ink-muted-48">
              {stat.side}
              {stat.trend ? (
                <Icon
                  name={stat.trend === "up" ? "tabler:arrow-up" : "tabler:arrow-down"}
                  className={stat.trend === "up" ? "text-ds-success" : "text-ds-danger"}
                />
              ) : null}
            </span>
          </div>
          <p className="mb-2.5 text-start font-ds-text text-ds-caption text-ds-ink-muted-48">{stat.label}</p>
          <div role="presentation" className={`h-1 w-full overflow-hidden rounded-full ${TINT_20[stat.tone]}`}>
            <div className={`h-full ${FILL_BG[stat.tone]}`} style={{ width: `${stat.percent}%` }} />
          </div>
        </div>
      </div>
    </Card>
  );
}
