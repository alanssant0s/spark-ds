import { Badge, Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { SubscriptionStat } from "@/data/dashboards/statistics";
import { SOLID_BG } from "../tones";

/** Cartão mensal com título + selo "Monthly", ícone sólido e valor. */
export function SubscriptionStatCard({ stat }: { stat: SubscriptionStat }) {
  return (
    <Card
      className="h-full"
      title={stat.title}
      actions={<Badge tone={stat.tone === "dark" ? "neutral" : stat.tone === "secondary" || stat.tone === "info" ? "primary" : stat.tone}>Monthly</Badge>}
    >
      <div className="flex items-center justify-between">
        <span className={`inline-flex size-15 items-center justify-center rounded-full text-2xl ${SOLID_BG[stat.tone]}`}>
          <Icon name={stat.icon} />
        </span>
        <div className="text-end">
          <h3 className="mb-2.5 font-ds-secondary text-xl leading-normal font-normal text-ds-ink">{stat.value}</h3>
          <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">{stat.caption}</p>
        </div>
      </div>
    </Card>
  );
}
