import { useState } from "react";
import type { DatePickerRowSpec } from "@/data/forms/pickers";
import { CalendarPanel } from "./CalendarPanel";
import { formatDate, formatTime } from "./dateUtils";
import { PopoverField } from "./PopoverField";
import { TimeSpinner, type TimeValue } from "./TimeSpinner";

const MULTIPLE_SEPARATOR = "; ";
const RANGE_SEPARATOR = " to ";

/** Campo de data (flatpickr): único, múltiplo ou intervalo, com hora opcional. */
export function DatePickerField({ spec }: { spec: DatePickerRowSpec }) {
  const [dates, setDates] = useState<Date[]>([...spec.initial]);
  const [time, setTime] = useState<TimeValue>({
    hour: spec.initial[0]?.getHours() ?? 0,
    minute: spec.initial[0]?.getMinutes() ?? 0,
  });

  const formatted = dates.map((date) => formatDate(date, spec.format));
  const separator = spec.mode === "range" ? RANGE_SEPARATOR : MULTIPLE_SEPARATOR;
  const base = formatted.join(separator);
  const display = spec.withTime && base ? `${base} ${formatTime(time.hour, time.minute)}` : base;

  return (
    <PopoverField label={spec.title} display={display} placeholder={spec.placeholder}>
      {(close) => (
        <div className="flex flex-col gap-1">
          <CalendarPanel
            mode={spec.mode}
            selected={dates}
            onSelect={(next) => {
              setDates(next);
              if (spec.mode === "single" && !spec.withTime) close();
            }}
            initialView={dates[0] ?? spec.min ?? spec.initial[0] ?? new Date(2026, 11, 10)}
            min={spec.min}
            max={spec.max}
            disabledDates={spec.disabled}
            weekNumbers={spec.weekNumbers}
          />
          {spec.withTime ? <TimeSpinner value={time} onChange={setTime} hour12={false} /> : null}
        </div>
      )}
    </PopoverField>
  );
}
