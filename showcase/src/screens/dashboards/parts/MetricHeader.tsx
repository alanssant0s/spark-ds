import type { ReactNode } from "react";
import { Badge } from "@ds";
import { Icon } from "@/components/Icon";
import type { Delta } from "@/data/dashboards/types";
import { IconCircle } from "./IconCircle";
import { PeriodSelect } from "./PeriodSelect";
import type { Tone } from "./tones";

export type MetricHeaderProps = {
  label: string;
  icon: string;
  tone: Tone;
  value: ReactNode;
  delta: Delta;
};

/** Cabeçalho de KPI com rótulo, ícone sólido, valor, selo de variação e seletor de período. */
export function MetricHeader({ label, icon, tone, value, delta }: MetricHeaderProps) {
  return (
    <div>
      <h4 className="mb-2.5 font-ds-secondary text-ds-fine-print leading-normal font-bold text-ds-ink-muted-48 uppercase">{label}</h4>
      <div className="mb-2.5 flex items-center gap-2.5 py-1.25">
        <IconCircle icon={icon} tone={tone} appearance="solid" />
        <h3 className="font-ds-secondary text-xl leading-normal font-medium text-ds-ink">{value}</h3>
        <Badge tone={delta.direction === "up" ? "success" : "danger"} className="px-1.75! py-0! text-sm! leading-normal!">
          <Icon name={delta.direction === "up" ? "tabler:arrow-up" : "tabler:arrow-down"} className="align-middle" />
          {delta.value}
        </Badge>
      </div>
      <PeriodSelect label={`${label} period`} />
    </div>
  );
}
