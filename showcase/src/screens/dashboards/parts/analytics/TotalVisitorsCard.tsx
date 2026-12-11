import { Card } from "@ds";
import { DEVICE_SHARES, VISITOR_GOALS } from "@/data/dashboards/analytics";
import { COMPACT_CELL_CLASS, CompactTable } from "../CompactTable";
import { MetricHeader } from "../MetricHeader";
import { SegmentedBar } from "../SegmentedBar";

const SEGMENTS = DEVICE_SHARES.map((device) => ({
  id: device.id,
  label: device.label,
  share: device.share,
  caption: device.sessions,
  tone: device.tone,
}));

const HEADERS = ["Goal", "Completed", "Target", "Progress"];

export function TotalVisitorsCard() {
  return (
    <Card className="h-full">
      <MetricHeader
        label="Total Visitors"
        icon="tabler:eye"
        tone="secondary"
        value="82.30M"
        delta={{ direction: "up", value: "6.84%" }}
      />
      <SegmentedBar segments={SEGMENTS} />
      <div className="mt-5 -mb-2.5 overflow-x-auto">
        <CompactTable headers={HEADERS}>
          {VISITOR_GOALS.map((goal) => (
            <tr key={goal.id}>
              <td className={COMPACT_CELL_CLASS}>{goal.goal}</td>
              <td className={COMPACT_CELL_CLASS}>{goal.completed}</td>
              <td className={COMPACT_CELL_CLASS}>{goal.target}</td>
              <td className={COMPACT_CELL_CLASS}>{goal.progress}</td>
            </tr>
          ))}
        </CompactTable>
      </div>
    </Card>
  );
}
