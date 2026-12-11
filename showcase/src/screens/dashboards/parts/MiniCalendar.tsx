import { useState } from "react";
import { IconButton, Select } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { CALENDAR_TODAY } from "@/data/dashboards/projects";
import { MONTH_LABELS, WEEKDAY_LABELS, buildMonthGrid } from "./calendarGrid";

const MONTHS_PER_YEAR = MONTH_LABELS.length;
const MONTH_OPTIONS = MONTH_LABELS.map((label, index) => ({ value: String(index), label }));

type MonthView = { year: number; month: number };
type Selection = { year: number; month: number; day: number };

/** Calendário mensal compacto (equivalente ao flatpickr inline), com navegação e seleção de dia. */
export function MiniCalendar() {
  const [view, setView] = useState<MonthView>({ year: CALENDAR_TODAY.year, month: CALENDAR_TODAY.month });
  const [selected, setSelected] = useState<Selection>(CALENDAR_TODAY);

  const shiftMonth = (delta: number) =>
    setView((current) => {
      const index = current.year * MONTHS_PER_YEAR + current.month + delta;
      return { year: Math.floor(index / MONTHS_PER_YEAR), month: index % MONTHS_PER_YEAR };
    });

  return (
    <div className="rounded-ds-md border border-dashed border-ds-hairline p-2">
      <div className="mb-2 flex items-center justify-between gap-2">
        <IconButton label="Previous month" size="sm" onClick={() => shiftMonth(-1)}>
          <Icon name="tabler:chevron-left" />
        </IconButton>
        <Select
          size="sm"
          aria-label="Month"
          options={MONTH_OPTIONS}
          value={String(view.month)}
          onValueChange={(value) => setView((current) => ({ ...current, month: Number(value) }))}
          className="w-36"
        />
        <IconButton label="Next month" size="sm" onClick={() => shiftMonth(1)}>
          <Icon name="tabler:chevron-right" />
        </IconButton>
      </div>
      <div className="grid grid-cols-7 text-center font-ds-text text-ds-fine-print">
        {WEEKDAY_LABELS.map((weekday) => (
          <span key={weekday} className="bg-ds-canvas-parchment/70 py-1.5 font-semibold text-ds-ink-muted-48">
            {weekday}
          </span>
        ))}
        {buildMonthGrid(view.year, view.month).map((cell) => {
          const isSelected = cell.year === selected.year && cell.month === selected.month && cell.day === selected.day;
          return (
            <button
              key={`${cell.year}-${cell.month}-${cell.day}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected({ year: cell.year, month: cell.month, day: cell.day })}
              className={cn(
                "mx-auto my-0.5 inline-flex size-8 cursor-pointer appearance-none items-center justify-center rounded-full border-0 font-ds-text text-ds-caption",
                isSelected ? "bg-ds-primary text-white" : cn("bg-transparent", cell.inMonth ? "text-ds-ink" : "text-ds-ink-muted-48"),
              )}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
