import { cn } from "@ds/lib/cn";
import { FILL_BG, type Tone } from "./tones";

export type BarSegment = {
  id: string;
  label: string;
  /** Percentual da largura total. */
  share: number;
  caption: string;
  tone: Tone;
};

export type SegmentedBarProps = {
  segments: BarSegment[];
};

/** Barra segmentada com rótulo e valor acima de cada trecho (Mobile Phone x Desktop). */
export function SegmentedBar({ segments }: SegmentedBarProps) {
  const lastIndex = segments.length - 1;
  return (
    <div className="flex justify-between gap-1.25">
      {segments.map((segment, index) => (
        <div key={segment.id} style={{ width: `${segment.share}%` }}>
          <p className="mt-2.5 mb-1.25 font-ds-text text-ds-caption font-medium text-ds-ink-muted-48 uppercase">{segment.label}</p>
          <h3 className="mb-2.5 font-ds-secondary text-lg leading-normal font-normal text-ds-ink">{segment.share.toFixed(2)}%</h3>
          <div
            className={cn(
              "mb-1.25 h-3 w-full overflow-hidden bg-ds-surface-pearl",
              index === 0 && "rounded-s-sm",
              index === lastIndex && "rounded-e-sm",
            )}
          >
            <div className={cn("h-full w-full", FILL_BG[segment.tone])} />
          </div>
          <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">{segment.caption}</p>
        </div>
      ))}
    </div>
  );
}
