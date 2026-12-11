import { HOURS_PER_DAY, MINUTES_PER_DAY, formatWeekdayDay, isSameDay, minutesIntoDay, startOfDay, addDays } from "./dateUtils";
import { EventChip } from "./EventChip";
import { eventsOnDay, EVENT_TONE_CLASS, type ParsedEvent } from "./events";

/** Fração mínima da altura para que eventos curtos continuem clicáveis. */
const MIN_BLOCK_PERCENT = 2.5;
const PERCENT = 100;

export type TimeGridViewProps = {
  days: readonly Date[];
  today: Date;
  events: readonly ParsedEvent[];
  onEventClick: (event: ParsedEvent) => void;
  onSlotClick: (day: Date) => void;
};

function hourLabel(hour: number): string {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric" }).format(new Date(2000, 0, 1, hour));
}

/** Visão semanal/diária: coluna de horas e blocos posicionados por minuto. */
export function TimeGridView({ days, today, events, onEventClick, onSlotClick }: TimeGridViewProps) {
  const hours = Array.from({ length: HOURS_PER_DAY }, (_, hour) => hour);
  return (
    <div className="flex h-full min-h-96 flex-col overflow-hidden border border-ds-hairline">
      <div className="flex border-b border-ds-hairline">
        <div className="w-14 shrink-0" />
        {days.map((day) => (
          <div key={day.getTime()} className={["flex-1 border-s border-ds-hairline py-2 text-center text-ds-caption font-semibold", isSameDay(day, today) ? "bg-ds-warning/10" : ""].join(" ")}>
            {formatWeekdayDay(day)}
          </div>
        ))}
      </div>
      <div className="flex border-b border-ds-hairline">
        <div className="w-14 shrink-0 px-1 py-1 text-end text-ds-fine-print text-ds-ink-muted-48">all-day</div>
        {days.map((day) => (
          <div key={day.getTime()} className="flex flex-1 flex-col gap-0.5 border-s border-ds-hairline p-0.5">
            {eventsOnDay(events, day)
              .filter((event) => event.allDay)
              .map((event) => (
                <EventChip key={event.id} event={event} onSelect={onEventClick} />
              ))}
          </div>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex">
          <div className="w-14 shrink-0">
            {hours.map((hour) => (
              <div key={hour} className="h-12 pe-1 text-end text-ds-fine-print text-ds-ink-muted-48">
                {hourLabel(hour)}
              </div>
            ))}
          </div>
          {days.map((day) => {
            const dayStart = startOfDay(day);
            const dayEnd = addDays(dayStart, 1);
            return (
              <div key={day.getTime()} className="relative flex-1 border-s border-ds-hairline">
                {hours.map((hour) => (
                  <button
                    key={hour}
                    type="button"
                    aria-label={`Add event ${day.toDateString()} ${hourLabel(hour)}`}
                    onClick={() => onSlotClick(new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour))}
                    className="block h-12 w-full cursor-pointer border-b border-ds-hairline"
                  />
                ))}
                {eventsOnDay(events, day)
                  .filter((event) => !event.allDay)
                  .map((event) => {
                    const startMinutes = event.startDate < dayStart ? 0 : minutesIntoDay(event.startDate);
                    const endMinutes = event.endDate >= dayEnd ? MINUTES_PER_DAY : minutesIntoDay(event.endDate);
                    const top = (startMinutes / MINUTES_PER_DAY) * PERCENT;
                    const height = Math.max(((endMinutes - startMinutes) / MINUTES_PER_DAY) * PERCENT, MIN_BLOCK_PERCENT);
                    return (
                      <button
                        key={event.id}
                        type="button"
                        onClick={() => onEventClick(event)}
                        style={{ top: `${top}%`, height: `${height}%` }}
                        className={["absolute inset-x-0.5 cursor-pointer overflow-hidden rounded-ds-xs border-s-[3px] px-1.5 py-0.5 text-left text-ds-fine-print font-medium", EVENT_TONE_CLASS[event.tone]].join(" ")}
                      >
                        {event.title}
                      </button>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
