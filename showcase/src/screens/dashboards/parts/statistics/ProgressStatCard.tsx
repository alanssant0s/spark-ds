import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { ProgressStat } from "@/data/dashboards/statistics";
import { ToneProgress } from "../ToneProgress";
import { SOLID_BG } from "../tones";

/** Ícone com anel, contagem à direita e barra de progresso rotulada. */
export function ProgressStatCard({ stat }: { stat: ProgressStat }) {
  return (
    <Card className="h-full">
      <div className="flex items-start justify-between">
        <span className={`inline-flex size-11 items-center justify-center rounded-full text-2xl ring-4 ring-inset ring-white/40 ${SOLID_BG[stat.tone]}`}>
          <Icon name={stat.icon} />
        </span>
        <div className="text-end">
          <h4 className="font-ds-secondary text-lg leading-normal font-medium text-ds-ink">{stat.value}</h4>
          <p className="text-ds-ink-muted-48">{stat.label}</p>
        </div>
      </div>
      <div className="mt-7">
        <div className="mb-1 flex justify-between font-ds-text text-ds-caption text-ds-ink-muted-48">
          <span className="text-ds-fine-print font-semibold">{stat.progressLabel}</span>
          <span>{stat.percent}%</span>
        </div>
        <ToneProgress value={stat.percent} tone={stat.tone} label={`${stat.label} ${stat.progressLabel.toLowerCase()}`} />
      </div>
    </Card>
  );
}
