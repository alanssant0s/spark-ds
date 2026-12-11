import type { CalendarEvent } from "@/data/comms/calendar";
import type { AvatarTone } from "@/data/comms/people";
import { addDays, startOfDay } from "./dateUtils";

export type ParsedEvent = CalendarEvent & { startDate: Date; endDate: Date };

export function parseEvent(event: CalendarEvent): ParsedEvent {
  return { ...event, startDate: new Date(event.start), endDate: new Date(event.end) };
}

/** Eventos que tocam o dia informado (inclui os que atravessam a meia-noite). */
export function eventsOnDay(events: readonly ParsedEvent[], day: Date): ParsedEvent[] {
  const dayStart = startOfDay(day);
  const dayEnd = addDays(dayStart, 1);
  return events
    .filter((event) => {
      if (event.allDay) return event.startDate >= dayStart && event.startDate < dayEnd;
      return event.startDate < dayEnd && event.endDate > dayStart;
    })
    .sort((a, b) => Number(Boolean(b.allDay)) - Number(Boolean(a.allDay)) || a.startDate.getTime() - b.startDate.getTime());
}

/** Classes do bloco de evento (fundo suave + barra lateral na cor do tom). */
export const EVENT_TONE_CLASS: Record<AvatarTone, string> = {
  primary: "bg-ds-primary/20 text-ds-primary",
  secondary: "bg-ds-secondary/20 text-ds-secondary",
  info: "bg-ds-info/20 text-ds-info",
  success: "bg-ds-success/20 text-ds-success",
  warning: "bg-ds-warning/20 text-ds-warning",
  danger: "bg-ds-danger/20 text-ds-danger",
  dark: "bg-ds-surface-black/20 text-ds-ink",
};

export const EVENT_DOT_CLASS: Record<AvatarTone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  info: "bg-ds-info",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-black",
};
