import { cn } from "@ds/lib/cn";
import {
  POSITION_ARRANGE_MARKERS,
  POSITION_AXIS_MARKERS,
  POSITION_CENTER_MARKERS,
  UTILITY_COPY,
} from "@/data/ui2/utilities";
import { UiCard } from "./UiCard";

function MarkerBox({ markers }: { markers: readonly string[] }) {
  return (
    <div className="relative m-5 rounded-ds-md border border-ds-hairline bg-ds-canvas-parchment p-20">
      {markers.map((position) => (
        <div key={position} className={cn("absolute size-6 rounded-ds-xs bg-ds-surface-tile-3", position)} />
      ))}
    </div>
  );
}

type PositionCardProps = { title: string; description: string; markers: readonly string[] };

function PositionCard({ title, description, markers }: PositionCardProps) {
  return (
    <UiCard title={title} description={description}>
      <MarkerBox markers={markers} />
    </UiCard>
  );
}

export const PositionArrangeCard = () => (
  <PositionCard title="Position in Arrange" description={UTILITY_COPY.positionArrange} markers={POSITION_ARRANGE_MARKERS} />
);
export const PositionCenterCard = () => (
  <PositionCard title="Position in Center" description={UTILITY_COPY.positionCenter} markers={POSITION_CENTER_MARKERS} />
);
export const PositionAxisCard = () => (
  <PositionCard title="Position in Axis" description={UTILITY_COPY.positionAxis} markers={POSITION_AXIS_MARKERS} />
);
