import { useState } from "react";
import { cn } from "@ds/lib/cn";
import {
  DEFAULT_RANGE_PRESET_ID,
  RANGE_PRESETS,
  REFERENCE_DATE,
  type RangePreset,
  type RangeRowId,
} from "@/data/forms/pickers";
import { CalendarPanel } from "./CalendarPanel";
import { addDays, formatDate, formatTime, startOfDay } from "./dateUtils";
import { PopoverField } from "./PopoverField";
import { TimeSpinner, type TimeValue } from "./TimeSpinner";

const RANGE_SEPARATOR = " - ";
const MIDNIGHT: TimeValue = { hour: 0, minute: 0 };
const AM_PM_HOUR_LABEL = (time: TimeValue): string => {
  const meridiem = time.hour >= 12 ? "PM" : "AM";
  const hour = time.hour % 12 === 0 ? 12 : time.hour % 12;
  return `${formatTime(hour, time.minute)} ${meridiem}`;
};

const today = startOfDay(REFERENCE_DATE);

const presetRange = (preset: RangePreset): Date[] => {
  const end = addDays(today, -preset.endOffsetDays);
  return [addDays(end, -(preset.days - 1)), end];
};

function PredefinedRangeField({ label }: { label: string }) {
  const [activeId, setActiveId] = useState(DEFAULT_RANGE_PRESET_ID);
  const active = RANGE_PRESETS.find((preset) => preset.id === activeId) ?? RANGE_PRESETS[0];
  const [start, end] = presetRange(active);
  const display = `${formatDate(start, "F j, Y")}${RANGE_SEPARATOR}${formatDate(end, "F j, Y")}`;

  return (
    <PopoverField label={label} display={display} leadingIcon="tabler:calendar" trailingIcon="tabler:chevron-down">
      {(close) => (
        <ul className="w-56 rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas py-1 shadow-ds-product">
          {RANGE_PRESETS.map((preset) => (
            <li key={preset.id}>
              <button
                type="button"
                onClick={() => {
                  setActiveId(preset.id);
                  close();
                }}
                className={cn(
                  "block w-full px-3 py-1.5 text-left font-ds-text text-ds-body focus-visible:outline-2 focus-visible:outline-ds-primary-focus",
                  preset.id === activeId
                    ? "bg-ds-primary text-ds-on-primary"
                    : "text-ds-ink hover:bg-ds-canvas-parchment",
                )}
              >
                {preset.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </PopoverField>
  );
}

function CalendarRangeField({ kind, label }: { kind: Exclude<RangeRowId, "predefined">; label: string }) {
  const [dates, setDates] = useState<Date[]>([today]);
  const [time, setTime] = useState<TimeValue>(MIDNIGHT);
  const isRange = kind !== "single";

  const [start, end] = dates;
  const dateText =
    kind === "range-time"
      ? `${formatDate(start, "d.m.y").slice(0, "dd.mm".length).replace(".", "/")}`
      : [start, end]
          .filter((date): date is Date => date !== undefined)
          .map((date) => formatDate(date, "m/d/Y"))
          .join(RANGE_SEPARATOR);
  const display = kind === "range-time" ? `${dateText} ${AM_PM_HOUR_LABEL(time)}` : dateText;

  return (
    <PopoverField label={label} display={display}>
      {(close) => (
        <div className="flex flex-col gap-1">
          <CalendarPanel
            mode={isRange ? "range" : "single"}
            selected={dates}
            onSelect={(next) => {
              setDates(next);
              if (!isRange) close();
            }}
            initialView={today}
          />
          {kind === "range-time" ? <TimeSpinner value={time} onChange={setTime} hour12 /> : null}
        </div>
      )}
    </PopoverField>
  );
}

/** Campo do cartão "Date Range Picker": intervalo, intervalo com hora, data única ou atalhos. */
export function DateRangeField({ kind, label }: { kind: RangeRowId; label: string }) {
  return kind === "predefined" ? (
    <PredefinedRangeField label={label} />
  ) : (
    <CalendarRangeField kind={kind} label={label} />
  );
}
