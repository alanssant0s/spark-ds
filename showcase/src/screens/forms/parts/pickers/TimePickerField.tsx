import { useState } from "react";
import type { TimePickerRowSpec } from "@/data/forms/pickers";
import { formatTime } from "./dateUtils";
import { PopoverField } from "./PopoverField";
import { TimeSpinner, type TimeValue } from "./TimeSpinner";

/** Campo de hora (timepickr) que abre o `TimeSpinner` num popover. */
export function TimePickerField({ spec }: { spec: TimePickerRowSpec }) {
  const [time, setTime] = useState<TimeValue>({ hour: spec.initialHour, minute: spec.initialMinute });

  return (
    <PopoverField label={spec.title} display={formatTime(time.hour, time.minute)}>
      {() => (
        <TimeSpinner
          value={time}
          onChange={setTime}
          hour12={false}
          minMinutes={spec.minMinutes}
          maxMinutes={spec.maxMinutes}
        />
      )}
    </PopoverField>
  );
}

/** Versão "inline": o seletor fica sempre visível, em 12 horas. */
export function InlineTimePicker({ spec }: { spec: TimePickerRowSpec }) {
  const [time, setTime] = useState<TimeValue>({ hour: spec.initialHour, minute: spec.initialMinute });
  return <TimeSpinner value={time} onChange={setTime} hour12 />;
}
