import { useState } from "react";
import { Select } from "@ds";
import { Icon } from "@/components/Icon";
import { DEFAULT_PERIOD, PERIOD_OPTIONS } from "@/data/dashboards/analytics";

export type PeriodSelectProps = {
  label: string;
};

/** Seletor de período ("Last 90 Days") com ícone de calendário, no tamanho `form-select-sm` do Paces (156 x 30, 13px). */
export function PeriodSelect({ label }: PeriodSelectProps) {
  const [period, setPeriod] = useState(DEFAULT_PERIOD);
  return (
    <div className="relative w-39">
      <Icon
        name="tabler:calendar"
        className="pointer-events-none absolute start-3 top-1/2 size-4.5 z-10 -translate-y-1/2 text-ds-ink-muted-48"
      />
      <Select
        size="sm"
        aria-label={label}
        options={PERIOD_OPTIONS}
        value={period}
        onValueChange={setPeriod}
        controlClassName="h-7.5! ps-10! text-ds-fine-print!"
      />
    </div>
  );
}
