import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { DETAILED_EVENTS, STREAM_EVENTS } from "@/data/work/activity";
import { SmallAvatar } from "./parts/SmallAvatar";
import { ToneBadge } from "./parts/ToneBadge";
import { TONE_TEXT } from "./parts/tones";

export default function ActivityScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Card title="Basic Activity Stream">
        <ul className="font-ds-text text-ds-body text-ds-ink">
          {STREAM_EVENTS.map((event, index) => (
            <li key={event.id} className={`flex items-center gap-5 ${index === 0 ? "pb-2.5" : "py-2.5"}`}>
              <ToneBadge tone={event.tone} variant="solid" label>
                {event.label}
              </ToneBadge>
              <span className="text-ds-ink-muted-48">{`Today at ${event.time}`}</span>
              <a href="#apps-projects-activity" className="inline-flex items-center gap-1.5 font-semibold hover:text-ds-primary">
                <SmallAvatar name={event.author} size="2xs" />
                {event.author}
              </a>
              {event.text}
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Expended Activity Stream" className="h-full">
        <ol className="font-ds-text text-ds-body text-ds-ink">
          {DETAILED_EVENTS.map((event) => (
            <li key={event.id} className="flex gap-x-5">
              <div className="relative -ms-px after:absolute after:start-1/2 after:top-7 after:bottom-0 after:w-px after:border-e after:border-dashed after:border-ds-hairline in-[li:last-child]:after:hidden">
                <span aria-hidden className="relative z-10 flex size-7.5 items-center justify-center rounded-ds-full border border-dashed border-ds-hairline">
                  <Icon name={event.icon} className={`size-4.5 ${TONE_TEXT[event.tone]}`} />
                </span>
              </div>
              <div className="min-w-0 flex-1 pb-5">
                <div className="flex justify-between gap-3">
                  <h5 className="mb-1.25">
                    {event.title}
                    <ToneBadge tone={event.tone} label className="ms-2.5">
                      {event.label}
                    </ToneBadge>
                  </h5>
                  <span className="shrink-0 text-ds-fine-print text-ds-ink-muted-48">{event.time}</span>
                </div>
                <p className="mb-1.25 text-ds-ink-muted-48">{event.text}</p>
                <div className="flex items-center gap-2.5">
                  <SmallAvatar name={event.author} size="2xs" />
                  <a href="#apps-projects-activity" className="font-semibold hover:text-ds-primary">
                    {event.author}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
