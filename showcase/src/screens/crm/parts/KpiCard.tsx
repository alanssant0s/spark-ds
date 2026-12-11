import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import type { KpiSummary, KpiTrend } from "@/data/crm/kpis";
import { Icon } from "@/components/Icon";
import { TONE_SOLID, TONE_TEXT } from "./tone";

const TREND_ICON: Record<KpiTrend, string> = {
  up: "tabler:arrow-up",
  down: "tabler:arrow-down",
  clock: "tabler:clock",
  dollar: "tabler:currency-dollar",
};

export type KpiCardProps = {
  kpi: KpiSummary;
  /** `Deals` e `Campaign` centralizam valor e variação (`gap-1.5`); `Proposals`/`Estimations` não. */
  centered?: boolean;
};

/** Cartão de indicador do CRM: valor, variação com ícone colorido, rótulo e (opcional) barra de progresso. */
export function KpiCard({ kpi, centered = false }: KpiCardProps) {
  return (
    <Card>
      <div className={cn("mb-5 flex justify-between", centered && "items-center")}>
        <h5 className="text-lg">
          {kpi.value}
          {kpi.unit ? (
            <>
              {" "}
              <small className="text-[11px]">{kpi.unit}</small>
            </>
          ) : null}
        </h5>
        <span className={cn("flex items-center", centered ? "gap-1.5" : "gap-1")}>
          {kpi.change}
          <Icon name={TREND_ICON[kpi.trend]} className={TONE_TEXT[kpi.iconTone]} />
        </span>
      </div>
      <p className={cn("text-ds-ink-muted-48", kpi.progress !== undefined && "mb-2.5")}>{kpi.label}</p>
      {kpi.progress !== undefined ? (
        <div
          role="progressbar"
          aria-label={kpi.label}
          aria-valuenow={kpi.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-1.25 w-full rounded-ds-full bg-ds-canvas-parchment"
        >
          <div className={cn("h-1.25 rounded-s-full", TONE_SOLID[kpi.tone])} style={{ width: `${kpi.progress}%` }} />
        </div>
      ) : null}
    </Card>
  );
}

export type KpiRowProps = {
  items: KpiSummary[];
  centered?: boolean;
};

export function KpiRow({ items, centered = false }: KpiRowProps) {
  return (
    <div className="mb-2.5 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-5">
      {items.map((kpi) => (
        <KpiCard key={kpi.id} kpi={kpi} centered={centered} />
      ))}
    </div>
  );
}
