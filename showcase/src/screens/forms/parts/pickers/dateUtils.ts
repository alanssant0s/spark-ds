import type { DateFormatPattern } from "@/data/forms/pickers";

export const DAYS_IN_WEEK = 7;
export const WEEKS_IN_GRID = 6;
export const MONTHS_IN_YEAR = 12;
const MS_PER_DAY = 86_400_000;
const FOUR_DIGITS = 4;
const TWO_DIGITS_START = FOUR_DIGITS - 2;
const THURSDAY = 4;

export const MONTH_NAMES: readonly string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export const WEEKDAY_SHORT: readonly string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad2 = (value: number): string => String(value).padStart(2, "0");
const MONTH_SHORT_LENGTH = 3;

export const startOfDay = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const addDays = (date: Date, amount: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);

/** Formata no estilo do flatpickr (`d`, `j`, `M`, `F`, `m`, `Y`, `y`). */
export function formatDate(date: Date, pattern: DateFormatPattern): string {
  const tokens: Record<string, string> = {
    d: pad2(date.getDate()),
    j: String(date.getDate()),
    M: MONTH_NAMES[date.getMonth()].slice(0, MONTH_SHORT_LENGTH),
    F: MONTH_NAMES[date.getMonth()],
    m: pad2(date.getMonth() + 1),
    Y: String(date.getFullYear()),
    y: String(date.getFullYear()).slice(TWO_DIGITS_START),
  };
  return pattern.replace(/[djMFmYy]/g, (token) => tokens[token] ?? token);
}

export const formatTime = (hour: number, minute: number): string => `${pad2(hour)}:${pad2(minute)}`;

/** Dia em 12h (`11`) e sufixo `AM`/`PM`. */
export function toHour12(hour: number): { hour: number; meridiem: "AM" | "PM" } {
  const meridiem = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return { hour: hour12, meridiem };
}

export type CalendarCell = { date: Date; inMonth: boolean };

/** 6 semanas (domingo a sábado) cobrindo o mês pedido. */
export function buildMonthGrid(year: number, month: number): CalendarCell[][] {
  const first = new Date(year, month, 1);
  const gridStart = addDays(first, -first.getDay());
  return Array.from({ length: WEEKS_IN_GRID }, (_, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_, day) => {
      const date = addDays(gridStart, week * DAYS_IN_WEEK + day);
      return { date, inMonth: date.getMonth() === month };
    }),
  );
}

/** Semana ISO-8601 (quinta-feira da semana define o ano). */
export function isoWeekNumber(date: Date): number {
  const target = startOfDay(date);
  const weekday = (target.getDay() + 6) % DAYS_IN_WEEK;
  target.setDate(target.getDate() - weekday + THURSDAY - 1);
  const firstThursday = new Date(target.getFullYear(), 0, THURSDAY);
  const diffDays = Math.round((target.getTime() - firstThursday.getTime()) / MS_PER_DAY);
  return 1 + Math.floor((diffDays + ((firstThursday.getDay() + 6) % DAYS_IN_WEEK)) / DAYS_IN_WEEK);
}
