import type { ReactNode } from "react";
import { Card } from "@ds";
import { DeltaText, type DeltaDirection } from "./DeltaText";
import { IconCircle } from "./IconCircle";
import type { Tone } from "./tones";

export type KpiCardProps = {
  label: string;
  value: ReactNode;
  delta: { direction: DeltaDirection; value: string };
  icon: string;
  tone?: Tone;
  /** Texto ao lado da variação. */
  caption?: string;
};

/** KPI do dashboard Ecommerce: rótulo, valor grande, variação "Since last month" e ícone redondo. */
export function KpiCard({ label, value, delta, icon, tone = "primary", caption = "Since last month" }: KpiCardProps) {
  return (
    <Card className="h-full" bodyClassName="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h5 className="mb-2 font-ds-secondary font-medium text-ds-ink-muted-48 uppercase">{label}</h5>
          <h3 className="my-5 py-1.25 font-ds-secondary text-xl leading-normal font-medium text-[color:var(--color-ds-body)]">{value}</h3>
          <p className="flex items-center gap-3.25 font-ds-text text-ds-ink-muted-48">
            <DeltaText direction={delta.direction} value={delta.value} />
            <span>{caption}</span>
          </p>
        </div>
        <IconCircle icon={icon} tone={tone} className="[&_svg]:size-5.5" />
      </div>
    </Card>
  );
}
