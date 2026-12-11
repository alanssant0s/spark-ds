/** Constantes da página `pages-coming-soon`. */

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

/** Referência fixa ("agora" da demonstração); o contador conta a partir dela. */
export const COUNTDOWN_REFERENCE_MS = Date.UTC(2026, 0, 1, 0, 0, 0);

/** Intervalo restante na primeira renderização (igual ao captado no Paces). */
const INITIAL_REMAINING = { days: 656, hours: 18, minutes: 37, seconds: 22 } as const;

export const COUNTDOWN_TARGET_MS =
  COUNTDOWN_REFERENCE_MS +
  MS_PER_SECOND *
    (INITIAL_REMAINING.seconds +
      SECONDS_PER_MINUTE *
        (INITIAL_REMAINING.minutes +
          MINUTES_PER_HOUR * (INITIAL_REMAINING.hours + HOURS_PER_DAY * INITIAL_REMAINING.days)));

export const COUNTDOWN_TICK_MS = MS_PER_SECOND;

export type CountdownUnit = "days" | "hours" | "minutes" | "seconds";

export const COUNTDOWN_UNITS: readonly { unit: CountdownUnit; label: string }[] = [
  { unit: "days", label: "Days" },
  { unit: "hours", label: "Hours" },
  { unit: "minutes", label: "Minutes" },
  { unit: "seconds", label: "Seconds" },
];

export const COUNTDOWN_DIVISORS = {
  MS_PER_SECOND,
  SECONDS_PER_MINUTE,
  MINUTES_PER_HOUR,
  HOURS_PER_DAY,
} as const;
