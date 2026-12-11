import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { IconStat, IconStatSurface } from "@/data/dashboards/statistics";
import { SOFT_BG, SOLID_BG } from "../tones";

const SURFACE_CLASS: Record<IconStatSurface, (tone: IconStat["tone"]) => string> = {
  solid: (tone) => `${SOLID_BG[tone]} ring-4 ring-inset ring-white/40`,
  soft: (tone) => SOFT_BG[tone],
  light: () => "bg-ds-surface-pearl text-ds-ink",
  dark: () => "bg-ds-ink text-white",
};

/** Valor e rótulo à esquerda, ícone redondo grande à direita. */
export function IconStatCard({ stat }: { stat: IconStat }) {
  return (
    <Card className="h-full" bodyClassName="flex items-center justify-between p-5">
      <div>
        <h3 className="mb-2.5 font-ds-secondary text-xl leading-normal font-normal text-ds-ink">{stat.value}</h3>
        <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">{stat.label}</p>
      </div>
      <span className={`inline-flex size-15 items-center justify-center rounded-full text-2xl ${SURFACE_CLASS[stat.surface](stat.tone)}`}>
        <Icon name={stat.icon} />
      </span>
    </Card>
  );
}
