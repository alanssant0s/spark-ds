import { Card, cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { SummaryStat, SummaryTone } from "@/data/hrm/stats";

const ICON_CLASS: Record<SummaryTone, string> = {
  neutral: "bg-ds-surface-pearl text-ds-ink",
  success: "bg-ds-success-soft text-ds-success",
  danger: "bg-ds-danger-soft text-ds-danger",
};

const TEXT_CLASS: Record<SummaryTone, string> = {
  neutral: "text-ds-ink-muted-48",
  success: "text-ds-success",
  danger: "text-ds-danger",
};

const VALUE_CLASS: Record<SummaryTone, string> = {
  neutral: "text-ds-ink",
  success: "text-ds-success",
  danger: "text-ds-danger",
};

/** Cartão de resumo (Holidays): legenda acima, valor abaixo, ícone à esquerda. */
function SummaryStatCard({ stat }: { stat: SummaryStat }) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full", ICON_CLASS[stat.tone])}>
          <Icon name={stat.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className={cn("mb-1 font-ds-text text-ds-caption", TEXT_CLASS[stat.tone])}>{stat.label}</p>
          <p className={cn("font-ds-secondary text-lg font-medium", VALUE_CLASS[stat.tone])}>{stat.value}</p>
        </div>
      </div>
    </Card>
  );
}

/** Grade de seis cartões (`md:2`, `lg:6`) da página Holidays. */
export function SummaryStatRow({ stats }: { stats: SummaryStat[] }) {
  return (
    <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
      {stats.map((stat) => (
        <SummaryStatCard key={stat.label} stat={stat} />
      ))}
    </div>
  );
}
