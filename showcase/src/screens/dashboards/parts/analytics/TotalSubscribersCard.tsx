import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { SUBSCRIBER_CHANNELS } from "@/data/dashboards/analytics";
import { MetricHeader } from "../MetricHeader";
import { MilestoneNotice } from "../MilestoneNotice";
import { ToneProgress } from "../ToneProgress";

export function TotalSubscribersCard() {
  return (
    <Card className="h-full lg:col-span-1 md:col-span-2">
      <MetricHeader
        label="Total Subscribers"
        icon="tabler:mail"
        tone="info"
        value="55.60k"
        delta={{ direction: "up", value: "4.87%" }}
      />
      {SUBSCRIBER_CHANNELS.map((channel) => (
        <div key={channel.id} className="mt-2.5 pt-1.25">
          <div className="mb-2.5 flex items-center justify-between">
            <h5 className="font-ds-secondary font-semibold text-ds-ink">{channel.label}</h5>
            <div className="flex items-center">
              <span>+ {channel.gained}</span>
              <span className="mx-6 flex items-center">
                <Icon name="tabler:circle-filled" className="size-2.5 text-ds-hairline" />
              </span>
              <span>{channel.share}%</span>
            </div>
          </div>
          <ToneProgress value={channel.share} tone={channel.tone} label={`${channel.label} share`} heightClass="h-1.25 mb-1.25" />
        </div>
      ))}
      <MilestoneNotice emphasis="strong" className="mt-5" message="You've reached a new subscriber milestone." value="29.4k" caption="Subscribers" />
    </Card>
  );
}
