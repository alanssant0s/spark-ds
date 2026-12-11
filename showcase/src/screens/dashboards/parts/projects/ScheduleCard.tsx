import { useState } from "react";
import { Button, Card, IconButton } from "@ds";
import { Icon } from "@/components/Icon";
import { SCHEDULE } from "@/data/dashboards/projects";
import { MiniCalendar } from "../MiniCalendar";
import { TEXT_TONE } from "../tones";

/** Calendário do mês e "Today's Schedule" com remoção de eventos. */
export function ScheduleCard() {
  const [events, setEvents] = useState(SCHEDULE);
  return (
    <Card className="h-full">
      <MiniCalendar />
      <div className="mt-5 mb-3 flex items-center justify-between font-ds-text text-ds-caption">
        <h4 className="font-semibold text-ds-ink">Today&apos;s Schedule:</h4>
        <a href="#dashboard-projects" className="font-medium text-ds-primary">
          View All
        </a>
      </div>
      <ul className="m-0 list-none space-y-5 p-0">
        {events.map((event) => (
          <li key={event.id} className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <span className={`inline-flex size-8 shrink-0 items-center justify-center text-xl ${TEXT_TONE[event.tone]}`}>
                <Icon name={event.icon} />
              </span>
              <div>
                <p className="mb-1 flex items-center gap-1 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
                  <Icon name="tabler:calendar" />
                  {event.time}
                </p>
                <h5 className="font-ds-text text-ds-caption font-medium text-ds-ink">{event.title}</h5>
              </div>
            </div>
            <IconButton
              label={`Remove ${event.title}`}
              size="sm"
              className="border border-ds-hairline"
              onClick={() => setEvents((current) => current.filter((item) => item.id !== event.id))}
            >
              <Icon name="tabler:x" />
            </IconButton>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-center">
        <Button size="sm">
          <Icon name="tabler:plus" /> Add New
        </Button>
      </div>
    </Card>
  );
}
