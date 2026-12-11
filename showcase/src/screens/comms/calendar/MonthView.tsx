import { DAYS_PER_WEEK, formatWeekday, isSameDay, monthGridDays, startOfDay } from "./dateUtils";
import { EventChip } from "./EventChip";
import { eventsOnDay, type ParsedEvent } from "./events";

/** Máximo de eventos listados por célula antes do "+N more". */
const MAX_EVENTS_PER_CELL = 3;

export type MonthViewProps = {
  cursor: Date;
  today: Date;
  events: readonly ParsedEvent[];
  onDayClick: (day: Date) => void;
  onEventClick: (event: ParsedEvent) => void;
  /** Evento externo solto sobre um dia (drag and drop). */
  onDropTitle: (title: string, day: Date) => void;
};

export function MonthView({ cursor, today, events, onDayClick, onEventClick, onDropTitle }: MonthViewProps) {
  const days = monthGridDays(cursor);
  const header = days.slice(0, DAYS_PER_WEEK);

  return (
    <div className="flex flex-col border-s border-t border-ds-hairline">
      <div className="grid grid-cols-7">
        {header.map((day) => (
          <div key={day.getDay()} className="border-b border-e border-ds-hairline py-0.5 text-center text-ds-caption font-bold">
            {formatWeekday(day)}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const inMonth = day.getMonth() === cursor.getMonth();
          const dayEvents = eventsOnDay(events, day);
          const visible = dayEvents.slice(0, MAX_EVENTS_PER_CELL);
          const hidden = dayEvents.length - visible.length;
          return (
            <div
              key={startOfDay(day).getTime()}
              role="button"
              tabIndex={0}
              aria-label={`Add event on ${day.toDateString()}`}
              onClick={() => onDayClick(day)}
              onKeyDown={(event) => {
                if (event.key === "Enter") onDayClick(day);
              }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                const title = event.dataTransfer.getData("text/plain");
                if (title) onDropTitle(title, day);
              }}
              className={[
                "min-h-19.25 cursor-pointer border-b border-e border-ds-hairline text-left",
                isSameDay(day, today) ? "bg-ds-warning/15" : "",
              ].join(" ")}
            >
              <div className={["p-1 text-end text-ds-caption", inMonth ? "" : "opacity-30"].join(" ")}>{day.getDate()}</div>
              <div className="flex flex-col">
                {visible.map((event) => (
                  <EventChip key={event.id} event={event} onSelect={onEventClick} showTime />
                ))}
                {hidden > 0 ? <span className="px-1.5 text-ds-fine-print text-ds-ink-muted-48">+{hidden} more</span> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
