import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { StripKpi } from "@/data/dashboards/types";
import { IconCircle } from "./IconCircle";

export const STRIP_CELL_CLASS = "p-5 text-center";
export const STRIP_LABEL_CLASS =
  "mb-2 font-ds-secondary text-ds-fine-print leading-normal font-medium text-ds-ink-muted-48 uppercase";

/** Célula de faixa de KPIs: rótulo, ícone + valor e variação "Since last month". */
export function KpiStripCell({ kpi }: { kpi: StripKpi }) {
  const up = kpi.delta.direction === "up";
  return (
    <div className={STRIP_CELL_CLASS}>
      <h5 className={STRIP_LABEL_CLASS}>{kpi.label}</h5>
      <div className="my-5 flex items-center justify-center gap-2.5">
        <IconCircle icon={kpi.icon} tone={kpi.tone} size="sm" />
        <h3 className="font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{kpi.value}</h3>
      </div>
      <p className="text-ds-ink-muted-48">
        <span className={cn(up ? "text-ds-success" : "text-ds-danger")}>
          <Icon name={up ? "tabler:chevron-up" : "tabler:chevron-down"} className="inline-block" />{" "}
          {kpi.delta.value}
        </span>
        <span className="ms-2.5 text-sm">Since last month</span>
      </p>
    </div>
  );
}
