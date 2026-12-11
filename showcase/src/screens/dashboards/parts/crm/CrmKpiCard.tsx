import type { ReactNode } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { CrmKpi } from "@/data/dashboards/crm";
import { cn } from "@ds/lib/cn";

/** `crm` (dashboard-crm) e `charts` (widgets-charts) divergem em rótulo, grade e variação. */
export type CrmKpiVariant = "crm" | "charts";

type VariantClasses = { grid: string; label: string; delta: string };

const VARIANT_CLASSES: Record<CrmKpiVariant, VariantClasses> = {
  crm: {
    grid: "",
    label: "text-ds-fine-print",
    delta: "",
  },
  charts: {
    grid: "gap-5",
    label: "truncate text-sm",
    delta: "flex items-center gap-1.25 text-sm",
  },
};

export type CrmKpiCardProps = {
  kpi: CrmKpi;
  chart: ReactNode;
  variant?: CrmKpiVariant;
};

/** KPI do CRM: texto e variação na metade esquerda, gráfico miniatura na metade direita. */
export function CrmKpiCard({ kpi, chart, variant = "crm" }: CrmKpiCardProps) {
  const styles = VARIANT_CLASSES[variant];
  const up = kpi.delta.direction === "up";
  return (
    <Card className="h-full">
      <div className={cn("grid grid-cols-2 items-center", styles.grid)}>
        <div>
          <h5 className={cn("mb-2 font-ds-secondary leading-normal font-medium text-ds-ink-muted-48 uppercase", styles.label)}>{kpi.label}</h5>
          <div className="my-5 flex items-center gap-2.5">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ds-surface-pearl/80">
              <Icon name={kpi.icon} className="size-5.5" />
            </span>
            <h3 className="font-ds-secondary text-xl leading-normal font-bold text-ds-ink">{kpi.value}</h3>
          </div>
          <p className="flex items-center gap-1">
            <span className={cn("me-2.5", styles.delta, up ? "text-ds-success" : "text-ds-danger")}>
              {kpi.delta.value}
              <Icon name={up ? "tabler:trending-up" : "tabler:trending-down"} className="ms-1.25 inline-block" />
            </span>
            <span className="text-ds-ink-muted-48">{kpi.change}</span>
          </p>
        </div>
        <div className="flex justify-end">{chart}</div>
      </div>
    </Card>
  );
}
