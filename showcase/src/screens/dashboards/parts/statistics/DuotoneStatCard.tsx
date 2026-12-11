import { Badge, Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { DuotoneStat } from "@/data/dashboards/statistics";
import { TEXT_TONE } from "../tones";

/** Ícone grande, valor, rótulo e selo de variação, centralizados. */
export function DuotoneStatCard({ stat }: { stat: DuotoneStat }) {
  return (
    <Card className="h-full" bodyClassName="p-5 text-center">
      <Icon name={stat.icon} className={`text-4xl ${TEXT_TONE[stat.tone]}`} />
      <h3 className="mt-5 mb-1 font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{stat.value}</h3>
      <p className="mb-4 font-ds-text text-ds-caption text-ds-ink-muted-48">{stat.label}</p>
      <Badge tone={stat.badgeTone}>
        <Icon name={stat.delta.direction === "up" ? "tabler:arrow-badge-up" : "tabler:arrow-badge-down"} className="me-0.5" />
        {stat.delta.value}
      </Badge>
    </Card>
  );
}
