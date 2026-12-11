/** Funções puras de data usadas pelo calendário (sem biblioteca externa). */

export const DAYS_PER_WEEK = 7;
export const HOURS_PER_DAY = 24;
export const MINUTES_PER_HOUR = 60;
export const MINUTES_PER_DAY = HOURS_PER_DAY * MINUTES_PER_HOUR;

/** Ordem do tema: a semana começa no domingo. */
const WEEK_START_DAY = 0;

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount, date.getHours(), date.getMinutes());
}

export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function startOfWeek(date: Date): Date {
  const offset = (date.getDay() - WEEK_START_DAY + DAYS_PER_WEEK) % DAYS_PER_WEEK;
  return addDays(startOfDay(date), -offset);
}

/** Seis semanas (42 dias) que cobrem o mês de `date`, como o FullCalendar. */
export function monthGridDays(date: Date): Date[] {
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const gridStart = startOfWeek(first);
  const weeks = 6;
  return Array.from({ length: weeks * DAYS_PER_WEEK }, (_, index) => addDays(gridStart, index));
}

export function weekDays(date: Date): Date[] {
  const start = startOfWeek(date);
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => addDays(start, index));
}

export function minutesIntoDay(date: Date): number {
  return date.getHours() * MINUTES_PER_HOUR + date.getMinutes();
}

/** `YYYY-MM-DDTHH:mm` local, o formato usado no dataset. */
export function toLocalIso(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export const formatMonthTitle = (date: Date) => new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date);
export const formatDayTitle = (date: Date) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(date);
export const formatWeekday = (date: Date) => new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
export const formatWeekdayDay = (date: Date) => new Intl.DateTimeFormat("en-US", { weekday: "short", month: "numeric", day: "numeric" }).format(date);
export const formatTime = (date: Date) => new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
/** Horário compacto do FullCalendar ("7:54p", "7a"): meridiano abreviado e minutos omitidos quando zerados. */
export function formatCompactTime(date: Date): string {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const meridiem = hours >= 12 ? "p" : "a";
  const hour12 = hours % 12 || 12;
  return `${hour12}${minutes === 0 ? "" : `:${String(minutes).padStart(2, "0")}`}${meridiem}`;
}
export const formatListDay = (date: Date) => new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);

export function formatWeekTitle(days: readonly Date[]): string {
  const first = days[0];
  const last = days[days.length - 1];
  const sameMonth = first.getMonth() === last.getMonth();
  const month = new Intl.DateTimeFormat("en-US", { month: "short" });
  const base = `${month.format(first)} ${first.getDate()} \u2013 ${sameMonth ? "" : `${month.format(last)} `}${last.getDate()}`;
  return `${base}, ${last.getFullYear()}`;
}
