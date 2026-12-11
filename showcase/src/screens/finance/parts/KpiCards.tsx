import type { ReactNode } from "react";
import { Card, cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { AmountKpi, CountKpi } from "@/data/finance/kpis";
import { formatCount } from "./format";
import { TONE_SOFT, TONE_SOLID, ToneBadge } from "./ToneBadge";

type KpiValueSize = "md" | "lg";

const VALUE_CLASS: Record<KpiValueSize, string> = {
  /** Expenses/Transactions: `text-xl mb-2.5`. */
  md: "mb-2.5 text-xl",
  /** Income: `text-2xl mb-3`. */
  lg: "mb-3 text-2xl",
};

/** Cartão de KPI do módulo Finance: ícone em círculo à esquerda, valor e rótulo à direita. */
export function FinanceKpiCard({ label, amount, icon, tone, valueSize = "md" }: AmountKpi & { valueSize?: KpiValueSize }) {
  return (
    <Card bodyClassName="p-5">
      <div className="flex items-center justify-between">
        <span className={cn("flex size-15 shrink-0 items-center justify-center rounded-full", TONE_SOFT[tone])}>
          <Icon name={icon} className="size-6" />
        </span>
        <div className="text-right">
          <h3 className={cn("m-0 leading-normal font-normal", VALUE_CLASS[valueSize])}>$<span>{formatCount(amount)}</span></h3>
          <p className="m-0 font-ds-text text-ds-caption text-ds-ink-muted-48">{label}</p>
        </div>
      </div>
    </Card>
  );
}

/** Cartão de KPI do módulo Promo: ícone sólido ao lado do valor, rótulo e variação embaixo. */
export function PromoKpiCard({ label, count, icon, tone, delta, deltaTone }: CountKpi) {
  return (
    <Card bodyClassName="p-5">
      <div className="mb-5 flex items-center gap-2.5">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", TONE_SOLID[tone])}>
          <Icon name={icon} className="size-5.5" />
        </span>
        <h3 className="m-0 font-ds-secondary text-xl leading-normal font-medium text-ds-ink">{formatCount(count)}</h3>
      </div>
      <div className="flex items-center justify-between font-ds-text text-ds-caption text-ds-ink">
        {label}
        <ToneBadge tone={deltaTone} variant="soft">
          {delta}
        </ToneBadge>
      </div>
    </Card>
  );
}

/** Grade de KPIs: 4 colunas no Finance (`gap-base`), 5 no Promo (gap curto, como o original). */
export function KpiGrid({ columns, children }: { columns: "four" | "five"; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2",
        columns === "four" ? "mb-5 gap-5 lg:grid-cols-4" : "mb-1.25 gap-1.25 lg:grid-cols-5",
      )}
    >
      {children}
    </div>
  );
}
