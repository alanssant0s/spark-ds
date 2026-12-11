import { lineCharts } from "@/data/charts-apex/line";
import { ChartGrid, chartItem, pickSpec, type GridEntry } from "./parts/ChartGrid";
import { RealtimeLineContent } from "./parts/RealtimeLineContent";
import { SyncedLinesContent } from "./parts/SyncedLinesContent";

const SYNC_TOP = pickSpec(lineCharts, "line-chart-syncing2");
const SYNC_BOTTOM = pickSpec(lineCharts, "line-chart-syncing");
const BRUSH_MAIN = pickSpec(lineCharts, "chart-line2");
const BRUSH_SELECTOR = pickSpec(lineCharts, "chart-line");
const REALTIME = pickSpec(lineCharts, "line-chart-realtime");

const ITEMS: GridEntry[] = [
  chartItem(pickSpec(lineCharts, "line-chart")),
  chartItem(pickSpec(lineCharts, "line-chart-datalabel")),
  chartItem(pickSpec(lineCharts, "line-chart-zoomable")),
  chartItem(pickSpec(lineCharts, "line-chart-annotations")),
  { id: SYNC_TOP.id, title: SYNC_TOP.title, content: <SyncedLinesContent first={SYNC_TOP} second={SYNC_BOTTOM} /> },
  chartItem(pickSpec(lineCharts, "line-chart-gradient")),
  chartItem(pickSpec(lineCharts, "line-chart-missing")),
  chartItem(pickSpec(lineCharts, "line-chart-dashed")),
  chartItem(pickSpec(lineCharts, "line-chart-stepline")),
  { id: BRUSH_MAIN.id, title: BRUSH_MAIN.title, content: <SyncedLinesContent first={BRUSH_MAIN} second={BRUSH_SELECTOR} /> },
  { id: REALTIME.id, title: REALTIME.title, content: <RealtimeLineContent spec={REALTIME} /> },
];

/** Paces: charts-apex-line. */
export default function LineScreen() {
  return <ChartGrid items={ITEMS} />;
}
