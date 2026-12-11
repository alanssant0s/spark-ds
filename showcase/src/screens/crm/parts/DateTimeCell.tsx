import type { IsoDate } from "@/data/crm/types";
import { formatDate } from "./format";

export type DateTimeCellProps = {
  date: IsoDate;
  /** Hora já formatada ("2:45 PM"). */
  time: string;
};

/** Data `21 Aug, 2025` seguida da hora em texto menor e apagado. */
export function DateTimeCell({ date, time }: DateTimeCellProps) {
  return (
    <span>
      {formatDate(date, "day-month")}
      <small className="ms-1 text-ds-ink-muted-48">{time}</small>
    </span>
  );
}
