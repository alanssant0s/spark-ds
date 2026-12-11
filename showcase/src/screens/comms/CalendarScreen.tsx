import { useMemo, useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { CALENDAR_EVENTS, CALENDAR_REFERENCE_DATE, EXTERNAL_EVENTS, type CalendarEvent } from "@/data/comms/calendar";
import type { AvatarTone } from "@/data/comms/people";
import { EventModal, type EventDraft } from "./calendar/EventModal";
import { ListView } from "./calendar/ListView";
import { MonthView } from "./calendar/MonthView";
import { TimeGridView } from "./calendar/TimeGridView";
import {
  addDays,
  addMonths,
  isSameDay,
  formatDayTitle,
  formatMonthTitle,
  formatWeekTitle,
  startOfDay,
  toLocalIso,
  weekDays,
} from "./calendar/dateUtils";
import { parseEvent, type ParsedEvent } from "./calendar/events";
import { ToneButton } from "./parts/ToneButton";

type CalendarView = "month" | "week" | "day" | "list";

const VIEWS: Array<{ id: CalendarView; label: string }> = [
  { id: "month", label: "month" },
  { id: "week", label: "week" },
  { id: "day", label: "day" },
  { id: "list", label: "list" },
];

const DEFAULT_DRAFT_TONE: AvatarTone = "primary";
const DEFAULT_EVENT_START_HOUR = 9;
const DEFAULT_EVENT_DURATION_HOURS = 1;
const DAYS_IN_WEEK_STEP = 7;
/** Botões do toolbar do FullCalendar original: sólidos na cor primária, unidos por margem -1px. */
const BUTTON_GROUP_CLASS =
  "inline-flex h-8.5 cursor-pointer items-center border border-ds-primary bg-ds-primary px-2.25 text-ds-caption capitalize text-ds-on-primary first:rounded-s-[3.5px] last:rounded-e-[3.5px] -ms-px first:ms-0 hover:bg-ds-primary-focus disabled:cursor-default disabled:opacity-65 disabled:hover:bg-ds-primary";
const BUTTON_ACTIVE_CLASS = "bg-ds-primary-focus";

function newDraft(day: Date, title = "", tone: AvatarTone = DEFAULT_DRAFT_TONE, hour = DEFAULT_EVENT_START_HOUR): EventDraft {
  const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour);
  const end = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour + DEFAULT_EVENT_DURATION_HOURS);
  return { title, tone, start: toLocalIso(start), end: toLocalIso(end), allDay: false };
}

export default function CalendarScreen() {
  const today = useMemo(() => startOfDay(new Date(CALENDAR_REFERENCE_DATE)), []);
  const [cursor, setCursor] = useState<Date>(today);
  const [view, setView] = useState<CalendarView>("month");
  const [events, setEvents] = useState<CalendarEvent[]>(CALENDAR_EVENTS);
  const [draft, setDraft] = useState<EventDraft | null>(null);
  const [nextId, setNextId] = useState(CALENDAR_EVENTS.length + 1);

  const parsed = useMemo(() => events.map(parseEvent), [events]);

  const step = (direction: 1 | -1) => {
    if (view === "month" || view === "list") setCursor((current) => addMonths(current, direction));
    else if (view === "week") setCursor((current) => addDays(current, direction * DAYS_IN_WEEK_STEP));
    else setCursor((current) => addDays(current, direction));
  };

  const title =
    view === "month" || view === "list" ? formatMonthTitle(cursor) : view === "week" ? formatWeekTitle(weekDays(cursor)) : formatDayTitle(cursor);

  const editEvent = (event: ParsedEvent) =>
    setDraft({ id: event.id, title: event.title, tone: event.tone, start: event.start, end: event.end, allDay: Boolean(event.allDay) });

  const saveEvent = (event: Omit<CalendarEvent, "id"> & { id?: string }) => {
    if (event.id) {
      setEvents((current) => current.map((item) => (item.id === event.id ? { ...item, ...event, id: item.id } : item)));
    } else {
      setEvents((current) => [...current, { ...event, id: `e${nextId}` }]);
      setNextId((current) => current + 1);
    }
    setDraft(null);
  };

  const deleteEvent = (id: string) => {
    setEvents((current) => current.filter((item) => item.id !== id));
    setDraft(null);
  };

  const dropExternal = (externalTitle: string, day: Date) => {
    const match = EXTERNAL_EVENTS.find((item) => item.title === externalTitle);
    if (!match) return;
    saveEvent({ ...newDraft(day, match.title, match.tone), allDay: true, id: undefined });
  };

  return (
    <div className="flex gap-1.25 lg:h-[calc(100vh-192px)]">
      <Card className="hidden h-full shrink-0 lg:flex">
        <ToneButton tone="primary" block onClick={() => setDraft(newDraft(today))}>
          <Icon name="tabler:plus" /> Create New Event
        </ToneButton>
        <p className="mb-5 mt-2.5 whitespace-nowrap text-ds-fine-print italic text-ds-ink-muted-48">Drag and drop your event or click in the calendar</p>
        {EXTERNAL_EVENTS.map((item) => (
          <div
            key={item.title}
            draggable
            onDragStart={(event) => event.dataTransfer.setData("text/plain", item.title)}
            className={["my-1.5 flex cursor-grab items-center rounded-ds-xs px-4 py-2 font-medium", EXTERNAL_BG[item.tone]].join(" ")}
          >
            <Icon name="tabler:circle-filled" className="me-2 align-middle" />
            {item.title}
          </div>
        ))}
      </Card>

      <Card className="h-full flex-1" bodyClassName="flex min-h-0 flex-col gap-5.25 overflow-y-auto">
        <div className="lg:hidden">
          <ToneButton tone="primary" block onClick={() => setDraft(newDraft(today))}>
            <Icon name="tabler:plus" /> Create New Event
          </ToneButton>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex">
            <button type="button" aria-label="Previous" className={BUTTON_GROUP_CLASS} onClick={() => step(-1)}>
              <Icon name="tabler:chevron-left" />
            </button>
            <button type="button" aria-label="Next" className={BUTTON_GROUP_CLASS} onClick={() => step(1)}>
              <Icon name="tabler:chevron-right" />
            </button>
            <button type="button" className={BUTTON_GROUP_CLASS} disabled={isSameDay(cursor, today)} onClick={() => setCursor(today)}>
              today
            </button>
          </div>
          <h2 className="text-lg">{title}</h2>
          <div className="inline-flex" role="group" aria-label="Calendar view">
            {VIEWS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={view === item.id}
                onClick={() => setView(item.id)}
                className={[BUTTON_GROUP_CLASS, view === item.id ? BUTTON_ACTIVE_CLASS : ""].join(" ")}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1">
          {view === "month" ? (
            <MonthView
              cursor={cursor}
              today={today}
              events={parsed}
              onDayClick={(day) => setDraft(newDraft(day))}
              onEventClick={editEvent}
              onDropTitle={dropExternal}
            />
          ) : null}
          {view === "week" || view === "day" ? (
            <TimeGridView
              days={view === "week" ? weekDays(cursor) : [startOfDay(cursor)]}
              today={today}
              events={parsed}
              onEventClick={editEvent}
              onSlotClick={(slot) => setDraft(newDraft(slot, "", DEFAULT_DRAFT_TONE, slot.getHours()))}
            />
          ) : null}
          {view === "list" ? <ListView cursor={cursor} events={parsed} onEventClick={editEvent} /> : null}
        </div>
      </Card>

      <EventModal draft={draft} onClose={() => setDraft(null)} onSave={saveEvent} onDelete={deleteEvent} />
    </div>
  );
}

const EXTERNAL_BG: Record<AvatarTone, string> = {
  primary: "bg-ds-primary/10 text-ds-primary",
  secondary: "bg-ds-secondary/10 text-ds-secondary",
  info: "bg-ds-info/10 text-ds-info",
  success: "bg-ds-success/10 text-ds-success",
  warning: "bg-ds-warning/10 text-ds-warning",
  danger: "bg-ds-danger/10 text-ds-danger",
  dark: "bg-ds-surface-black/10 text-ds-ink",
};
