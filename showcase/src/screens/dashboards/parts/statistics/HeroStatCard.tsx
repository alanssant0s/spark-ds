import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { HeroStat, HeroVariant } from "@/data/dashboards/statistics";

type VariantStyle = { card: string; label: string; caption: string; delta: string; icon: string };

/** Três apresentações do mesmo cartão: padrão, tingido (info) e sólido (primary). */
const VARIANT_STYLE: Record<HeroVariant, VariantStyle> = {
  default: {
    card: "",
    label: "text-ds-ink-muted-48",
    caption: "text-ds-ink-muted-48",
    delta: "",
    icon: "rounded-ds-md bg-ds-primary/15 text-ds-primary",
  },
  tinted: {
    card: "bg-ds-info/10!",
    label: "text-ds-ink-muted-48",
    caption: "text-ds-ink-muted-48",
    delta: "",
    icon: "rounded-full bg-ds-info text-white",
  },
  solid: {
    card: "border-ds-primary! bg-ds-primary!",
    label: "text-white/60",
    caption: "text-white/60",
    delta: "text-white",
    icon: "rounded-ds-md bg-white/25 text-white",
  },
};

export function HeroStatCard({ stat }: { stat: HeroStat }) {
  const style = VARIANT_STYLE[stat.variant];
  const up = stat.delta.direction === "up";
  const valueClass = stat.variant === "solid" ? "text-white" : "text-ds-ink";
  const deltaClass = style.delta || (up ? "text-ds-success" : "text-ds-danger");
  return (
    <Card className={cn("h-full", style.card)} bodyClassName="p-5">
      <div className="flex justify-between gap-3">
        <div>
          <h5 className={cn("mb-2 font-ds-secondary text-sm leading-normal font-medium uppercase", style.label)}>{stat.label}</h5>
          <h3 className={cn("my-2.5 py-1.25 font-ds-secondary text-xl leading-normal font-semibold", valueClass)}>{stat.value}</h3>
          <p className={cn("flex items-center gap-1 font-ds-text text-ds-caption", style.caption)}>
            <span className={cn("inline-flex items-center", deltaClass)}>
              <Icon name={up ? "tabler:arrow-up" : "tabler:arrow-down"} className="inline-block" />
              {stat.delta.value}
            </span>
            Since last month
          </p>
        </div>
        <span className={cn("inline-flex size-11 shrink-0 items-center justify-center text-xl", style.icon)}>
          <Icon name={stat.icon} />
        </span>
      </div>
    </Card>
  );
}
