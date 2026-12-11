export type CalendarDay = {
  year: number;
  /** 0 = janeiro. */
  month: number;
  day: number;
  inMonth: boolean;
};

export const WEEKDAY_LABELS: readonly string[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const MONTH_LABELS: readonly string[] = [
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

const WEEKS_SHOWN = 6;
const DAYS_PER_WEEK = 7;

/** Grade de seis semanas (domingo a sábado) do mês informado, incluindo dias dos meses vizinhos. */
export function buildMonthGrid(year: number, month: number): CalendarDay[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  return Array.from({ length: WEEKS_SHOWN * DAYS_PER_WEEK }, (_, index) => {
    const date = new Date(year, month, 1 - firstWeekday + index);
    return {
      year: date.getFullYear(),
      month: date.getMonth(),
      day: date.getDate(),
      inMonth: date.getMonth() === month,
    };
  });
}
