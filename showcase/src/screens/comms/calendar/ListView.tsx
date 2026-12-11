import { formatListDay, formatTime, startOfDay } from "./dateUtils";
import { EVENT_DOT_CLASS, type ParsedEvent } from "./events";

export type ListViewProps = {
  cursor: Date;
  events: readonly ParsedEvent[];
  onEventClick: (event: ParsedEvent) => void;
};

/** Visão em lista do mês (`listMonth`): eventos agrupados por dia. */
export function ListView({ cursor, events, onEventClick }: ListViewProps) {
  const monthEvents = events
    .filter((event) => event.startDate.getFullYear() === cursor.getFullYear() && event.startDate.getMonth() === cursor.getMonth())
    .sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

  if (monthEvents.length === 0) {
    return <p className="py-10 text-center text-ds-ink-muted-48">No events to display</p>;
  }

  const groups = new Map<number, ParsedEvent[]>();
  for (const event of monthEvents) {
    const key = startOfDay(event.startDate).getTime();
    groups.set(key, [...(groups.get(key) ?? []), event]);
  }

  return (
    <div className="border border-ds-hairline">
      {[...groups.entries()].map(([dayKey, dayEvents]) => (
        <section key={dayKey}>
          <h3 className="bg-ds-canvas-parchment px-4 py-2 text-ds-caption">{formatListDay(new Date(dayKey))}</h3>
          <ul>
            {dayEvents.map((event) => (
              <li key={event.id} className="border-t border-ds-hairline">
                <button type="button" onClick={() => onEventClick(event)} className="flex w-full cursor-pointer items-center gap-4 px-4 py-2 text-left hover:bg-ds-canvas-parchment/50">
                  <span className="w-28 shrink-0 text-ds-caption text-ds-ink-muted-48">
                    {event.allDay ? "all-day" : `${formatTime(event.startDate)} \u2013 ${formatTime(event.endDate)}`}
                  </span>
                  <span aria-hidden className={["size-2.5 shrink-0 rounded-ds-full", EVENT_DOT_CLASS[event.tone]].join(" ")} />
                  <span>{event.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
