import { useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  MONTH_NAMES,
  MONTHS_IN_YEAR,
  WEEKDAY_SHORT,
  buildMonthGrid,
  isSameDay,
  isoWeekNumber,
  startOfDay,
} from "./dateUtils";

export type CalendarMode = "single" | "multiple" | "range";

export type CalendarPanelProps = {
  mode: CalendarMode;
  selected: readonly Date[];
  onSelect: (next: Date[]) => void;
  /** Mês exibido ao abrir (padrão: primeira data selecionada). */
  initialView: Date;
  min?: Date;
  max?: Date;
  disabledDates?: readonly Date[];
  weekNumbers?: boolean;
  className?: string;
};

const NAV_BUTTON_CLASS =
  "flex size-7 items-center justify-center rounded-ds-xs text-ds-ink-muted-48 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus";
const CONTROL_CLASS =
  "h-6 rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas px-2 font-ds-text text-ds-caption text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus";

/** Calendário mensal (estilo flatpickr) com seleção única, múltipla ou por intervalo. */
export function CalendarPanel({
  mode,
  selected,
  onSelect,
  initialView,
  min,
  max,
  disabledDates = [],
  weekNumbers = false,
  className,
}: CalendarPanelProps) {
  const [view, setView] = useState({ year: initialView.getFullYear(), month: initialView.getMonth() });
  const grid = buildMonthGrid(view.year, view.month);

  const shiftMonth = (delta: number) =>
    setView(({ year, month }) => {
      const next = new Date(year, month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const isDisabled = (date: Date): boolean =>
    (min !== undefined && date < startOfDay(min)) ||
    (max !== undefined && date > startOfDay(max)) ||
    disabledDates.some((blocked) => isSameDay(blocked, date));

  const isSelected = (date: Date): boolean => selected.some((item) => isSameDay(item, date));

  const [rangeStart, rangeEnd] = [selected[0], selected[1]];
  const inRange = (date: Date): boolean =>
    mode === "range" && rangeStart !== undefined && rangeEnd !== undefined && date > rangeStart && date < rangeEnd;

  const pick = (date: Date) => {
    if (isDisabled(date)) return;
    if (mode === "single") return onSelect([date]);
    if (mode === "multiple") {
      return onSelect(isSelected(date) ? selected.filter((item) => !isSameDay(item, date)) : [...selected, date]);
    }
    if (selected.length === 1 && date >= selected[0]) return onSelect([selected[0], date]);
    return onSelect([date]);
  };

  return (
    <div
      className={cn(
        "w-77 rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas shadow-ds-product",
        weekNumbers && "w-85",
        className,
      )}
    >
      <div className="flex h-10 items-center justify-between gap-1 px-1">
        <button type="button" aria-label="Previous month" className={NAV_BUTTON_CLASS} onClick={() => shiftMonth(-1)}>
          <Icon name="tabler:chevron-left" className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          <select
            aria-label="Month"
            value={view.month}
            onChange={(event) => setView((current) => ({ ...current, month: Number(event.target.value) }))}
            className={CONTROL_CLASS}
          >
            {MONTH_NAMES.slice(0, MONTHS_IN_YEAR).map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
          </select>
          <input
            aria-label="Year"
            type="number"
            value={view.year}
            onChange={(event) => setView((current) => ({ ...current, year: Number(event.target.value) }))}
            className={cn(CONTROL_CLASS, "w-17")}
          />
        </div>
        <button type="button" aria-label="Next month" className={NAV_BUTTON_CLASS} onClick={() => shiftMonth(1)}>
          <Icon name="tabler:chevron-right" className="size-4" />
        </button>
      </div>
      <table className="w-full border-collapse text-center font-ds-text text-ds-body">
        <thead>
          <tr className="bg-ds-canvas-parchment text-xs font-semibold text-ds-body-muted">
            {weekNumbers ? <th scope="col" className="h-7 w-8 font-semibold">Wk</th> : null}
            {WEEKDAY_SHORT.map((day) => (
              <th key={day} scope="col" className="h-7 font-semibold">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((week) => (
            <tr key={week[0].date.toISOString()}>
              {weekNumbers ? (
                <td className="text-ds-caption text-ds-ink-muted-48">{isoWeekNumber(week[0].date)}</td>
              ) : null}
              {week.map(({ date, inMonth }) => {
                const active = isSelected(date);
                const disabled = isDisabled(date);
                return (
                  <td key={date.toISOString()} className="p-0">
                    <button
                      type="button"
                      aria-label={date.toDateString()}
                      aria-pressed={active}
                      disabled={disabled}
                      onClick={() => pick(date)}
                      className={cn(
                        "mx-auto flex size-9.75 items-center justify-center rounded-full text-ds-body font-semibold focus-visible:outline-2 focus-visible:outline-ds-primary-focus",
                        inMonth ? "text-ds-body-muted" : "text-ds-ink-muted-48",
                        !active && !disabled && "hover:bg-ds-canvas-parchment",
                        inRange(date) && "bg-ds-canvas-parchment",
                        active && "bg-ds-primary text-ds-on-primary hover:bg-ds-primary",
                        disabled && "cursor-not-allowed text-ds-ink-muted-48 opacity-40",
                      )}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
