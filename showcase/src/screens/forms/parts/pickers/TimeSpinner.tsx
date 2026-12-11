import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { toHour12 } from "./dateUtils";

export type TimeValue = { hour: number; minute: number };

const HOURS_PER_DAY = 24;
const MINUTES_PER_HOUR = 60;
const NOON_HOUR = 12;

export type TimeSpinnerProps = {
  value: TimeValue;
  onChange: (next: TimeValue) => void;
  hour12: boolean;
  /** Limites em minutos desde 00:00. */
  minMinutes?: number;
  maxMinutes?: number;
  className?: string;
};

const ARROW_CLASS =
  "flex h-3 w-full items-center justify-center text-ds-ink-muted-48 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus";
const FIELD_CLASS =
  "w-10 rounded-ds-xs border-0 bg-transparent text-center font-ds-text text-ds-body text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus";

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

/** Seletor de hora (horas, minutos e AM/PM) com setas de incremento. */
export function TimeSpinner({ value, onChange, hour12, minMinutes = 0, maxMinutes, className }: TimeSpinnerProps) {
  const upper = maxMinutes ?? HOURS_PER_DAY * MINUTES_PER_HOUR - 1;
  const emit = (hour: number, minute: number) => {
    const total = clamp(
      ((hour + HOURS_PER_DAY) % HOURS_PER_DAY) * MINUTES_PER_HOUR + ((minute + MINUTES_PER_HOUR) % MINUTES_PER_HOUR),
      minMinutes,
      upper,
    );
    onChange({ hour: Math.floor(total / MINUTES_PER_HOUR), minute: total % MINUTES_PER_HOUR });
  };

  const shown = hour12 ? toHour12(value.hour) : { hour: value.hour, meridiem: null };
  const display = (amount: number) => String(amount).padStart(2, "0");

  const column = (label: string, text: string, onStep: (delta: number) => void) => (
    <div className="flex w-12 flex-col items-center">
      <button type="button" aria-label={`Increase ${label}`} className={ARROW_CLASS} onClick={() => onStep(1)}>
        <Icon name="tabler:chevron-up" className="size-3" />
      </button>
      <span aria-label={label} className={cn(FIELD_CLASS, "py-1.5")}>
        {text}
      </span>
      <button type="button" aria-label={`Decrease ${label}`} className={ARROW_CLASS} onClick={() => onStep(-1)}>
        <Icon name="tabler:chevron-down" className="size-3" />
      </button>
    </div>
  );

  return (
    <div
      className={cn(
        "flex w-66 items-center justify-center rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas px-2 py-1 shadow-ds-product",
        className,
      )}
    >
      {column("hours", display(shown.hour), (delta) => emit(value.hour + delta, value.minute))}
      <span className="px-1 text-ds-body font-semibold text-ds-body-muted">:</span>
      {column("minutes", display(value.minute), (delta) => emit(value.hour, value.minute + delta))}
      {shown.meridiem ? (
        <button
          type="button"
          aria-label="Toggle AM/PM"
          className="ms-4 w-12 rounded-ds-xs py-1.5 font-ds-text text-ds-body font-semibold text-ds-body-muted hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
          onClick={() => emit(value.hour + NOON_HOUR, value.minute)}
        >
          {shown.meridiem}
        </button>
      ) : null}
    </div>
  );
}
