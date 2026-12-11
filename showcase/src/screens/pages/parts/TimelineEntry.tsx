import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { TimelineEntryData, TimelineMarker } from "@/data/pages/timeline";
import { InitialsAvatar } from "./InitialsAvatar";
import { SOFT_BG, SOLID_BG, TEXT_COLOR } from "./tones";

export type TimelineEntryProps = {
  entry: TimelineEntryData;
  isFirst: boolean;
  isLast: boolean;
};

/** Início do conector tracejado: abaixo do marcador (primeiro item) ou colado ao topo da linha. */
function connectorTop(marker: TimelineMarker, isFirst: boolean): string {
  switch (marker.kind) {
    case "dot":
      return isFirst ? "top-3" : "top-0";
    case "icon-solid":
    case "icon-soft":
      return isFirst ? "top-4" : "top-0";
    case "icon-dashed":
    case "avatar":
      return "top-8";
  }
}

function Marker({ marker }: { marker: TimelineMarker }) {
  switch (marker.kind) {
    case "dot":
      return <span className={cn("ms-0.5 block size-3.25 rounded-full", SOLID_BG[marker.tone])} />;
    case "icon-solid":
      return (
        <span
          className={cn("flex size-7.5 items-center justify-center rounded-full text-ds-on-primary", SOLID_BG[marker.tone])}
        >
          <Icon name={marker.icon} className="text-lg" />
        </span>
      );
    case "icon-soft":
      return (
        <span
          className={cn(
            "flex size-7.5 items-center justify-center rounded-full",
            SOFT_BG[marker.tone],
            TEXT_COLOR[marker.tone],
          )}
        >
          <Icon name={marker.icon} className="text-lg" />
        </span>
      );
    case "icon-dashed":
      return (
        <span className="flex size-7.5 items-center justify-center rounded-full border border-dashed border-ds-hairline text-ds-ink-muted-48">
          <Icon name={marker.icon} className="text-lg" />
        </span>
      );
    case "avatar":
      return <InitialsAvatar name={marker.name} className="size-7.5 text-xs" />;
  }
}

/** Uma linha da linha do tempo: tempo, marcador com conector tracejado e conteúdo. */
export function TimelineEntry({ entry, isFirst, isLast }: TimelineEntryProps) {
  return (
    <li className="flex gap-x-5">
      {entry.time ? (
        <div className="w-15 text-end md:w-25">
          <span className="text-ds-ink-muted-48">{entry.time}</span>
        </div>
      ) : null}
      <div className="relative -ms-px">
        {isLast ? null : (
          <span
            aria-hidden
            className={cn(
              "absolute start-1/2 bottom-0 w-px border-e border-dashed border-ds-hairline",
              connectorTop(entry.marker, isFirst),
            )}
          />
        )}
        <div className="relative z-10 flex items-center justify-center">
          <Marker marker={entry.marker} />
        </div>
      </div>
      <div className={cn("flex-1", isLast ? undefined : "pb-7.5")}>
        <h5 className="mb-1.25">{entry.title}</h5>
        <p className="mb-1.25 text-ds-ink-muted-48">{entry.description}</p>
        <span className="font-semibold text-ds-primary">{`By ${entry.author}`}</span>
      </div>
    </li>
  );
}
