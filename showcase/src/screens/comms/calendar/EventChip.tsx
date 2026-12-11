import type { ParsedEvent } from "./events";
import { EVENT_TONE_CLASS } from "./events";
import { formatCompactTime } from "./dateUtils";

export type EventChipProps = {
  event: ParsedEvent;
  onSelect: (event: ParsedEvent) => void;
  /** Mostra o horário antes do título (visões em grade mensal). */
  showTime?: boolean;
  className?: string;
};

/** Bloco clicável de evento com barra lateral colorida. */
export function EventChip({ event, onSelect, showTime = false, className }: EventChipProps) {
  return (
    <button
      type="button"
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onSelect(event);
      }}
      className={[
        "mx-0.5 mt-2 block w-auto cursor-pointer truncate rounded-ds-xs px-3 py-1.5 text-left text-[11.9px] font-medium leading-normal",
        EVENT_TONE_CLASS[event.tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {showTime && !event.allDay ? <span className="me-0.75">{formatCompactTime(event.startDate)}</span> : null}
      <span className="font-bold">{event.title}</span>
    </button>
  );
}
