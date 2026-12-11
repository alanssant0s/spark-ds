import { Button, Card } from "@ds";
import { CHANNELS } from "@/data/dashboards/widgetsMixed";
import { BrandIcon } from "../BrandIcon";
import { ToneProgress } from "../ToneProgress";

/** "Channels": participação por canal com barras e botão de relatório. */
export function ChannelsCard() {
  return (
    <Card title="Channels">
      <ul className="m-0 mb-2.5 list-none space-y-5 p-0">
        {CHANNELS.map((channel) => (
          <li key={channel.id}>
            <div className="mb-1 flex items-center justify-between font-ds-text text-ds-caption text-ds-ink">
              <span className="flex items-center gap-2">
                <BrandIcon name={channel.brand} className="h-4" />
                {channel.label}
              </span>
              <span className="font-semibold">{channel.percent}%</span>
            </div>
            <ToneProgress value={channel.percent} tone="success" label={`${channel.label} share`} heightClass="h-2" />
          </li>
        ))}
      </ul>
      <Button className="mt-2.5 w-full">Download Reports</Button>
    </Card>
  );
}
