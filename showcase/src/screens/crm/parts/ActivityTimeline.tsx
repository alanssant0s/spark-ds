import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { ActivityDay, ActivityItem, ActivityMessageSegment } from "@/data/crm/activities";
import { PlainLink } from "./PlainLink";
import { TONE_TEXT } from "./tone";
import { ToneBadge } from "./ToneBadge";
import { ToneButton } from "./ToneButton";

/** Selo cinza com contorno (`bg-default-100 border-default-300 text-default-400`) das atividades neutras. */
const NEUTRAL_BADGE = "border border-ds-hairline bg-ds-canvas-parchment! text-ds-ink-muted-48!";

function Segment({ segment }: { segment: ActivityMessageSegment }) {
  switch (segment.kind) {
    case "strong":
      return <strong className="font-semibold">{segment.text}</strong>;
    case "link":
      return <PlainLink className="text-ds-primary">{segment.text}</PlainLink>;
    case "person":
      return <span className="font-semibold text-ds-primary">{segment.text}</span>;
    case "text":
      return <>{segment.text}</>;
  }
}

function TimelineEntry({ item, last }: { item: ActivityItem; last: boolean }) {
  const neutralBadge = item.badge.tone === "neutral";
  return (
    <li className="flex gap-x-5">
      <time className="w-30 text-end text-sm text-ds-ink-muted-48">{item.time}</time>
      <div
        className={cn(
          "relative -ms-px",
          !last && "after:absolute after:start-1/2 after:top-7 after:bottom-0 after:w-px after:border-e after:border-dashed after:border-ds-hairline",
        )}
        aria-hidden
      >
        <div className="relative z-10 flex size-7.5 items-center justify-center rounded-ds-full border border-dashed border-ds-hairline bg-ds-canvas">
          <Icon name={item.icon} className={cn("size-4.5", TONE_TEXT[item.iconTone])} />
        </div>
      </div>
      <div className="grow pb-7.5">
        <p className="mb-1.25">
          {item.message.map((segment, index) => (
            <Segment key={index} segment={segment} />
          ))}
        </p>
        {item.actions.length > 0 ? (
          <div className="my-2.5 flex flex-wrap items-center gap-2.5">
            {item.actions.map((action) => (
              <ToneButton key={action.label} tone={action.tone} variant="outline" size="sm">
                {action.label}
              </ToneButton>
            ))}
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-2.5">
          <ToneBadge tone={item.badge.tone} padding="plain" className={neutralBadge ? NEUTRAL_BADGE : undefined}>
            {item.badge.label}
          </ToneBadge>
          <small className="text-ds-ink-muted-48">{item.timestamp}</small>
        </div>
      </div>
    </li>
  );
}

/** Linha do tempo de atividades agrupada por dia (hora, ícone, mensagem, ações e marcadores). */
export function ActivityTimeline({ days }: { days: readonly ActivityDay[] }) {
  return (
    <div className="space-y-5">
      {days.map((day) => (
        <section key={day.date} aria-label={day.date}>
          <h6 className="mb-5 text-xs font-bold text-ds-ink-muted-48">{day.date}</h6>
          <ol className="m-0 list-none p-0">
            {day.items.map((item, index) => (
              <TimelineEntry key={item.timestamp} item={item} last={index === day.items.length - 1} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
