import { areaCharts } from "@/data/charts-apex/area";
import { ChartGrid, chartItem, pickSpec, type GridEntry } from "./parts/ChartGrid";
import { DatetimeAreaContent } from "./parts/DatetimeAreaContent";
import { GithubBrushContent } from "./parts/GithubBrushContent";

const DATETIME = pickSpec(areaCharts, "area-chart-datetime");
const GITHUB_BRUSH = pickSpec(areaCharts, "area-chart-github");
const GITHUB_MAIN = pickSpec(areaCharts, "area-chart-github2");

/** Cartões na ordem do original; os dois do meio têm controles próprios. */
const ITEMS: GridEntry[] = [
  chartItem(pickSpec(areaCharts, "basic-area")),
  chartItem(pickSpec(areaCharts, "spline-area")),
  { id: DATETIME.id, title: DATETIME.title, content: <DatetimeAreaContent spec={DATETIME} /> },
  chartItem(pickSpec(areaCharts, "area-chart-negative")),
  {
    id: GITHUB_BRUSH.id,
    title: GITHUB_BRUSH.title,
    content: <GithubBrushContent brush={GITHUB_BRUSH} main={GITHUB_MAIN} />,
  },
  chartItem(pickSpec(areaCharts, "stacked-area")),
  chartItem(pickSpec(areaCharts, "area-timeSeries")),
  chartItem(pickSpec(areaCharts, "area-chart-nullvalues")),
];

/** Paces: charts-apex-area. */
export default function AreaScreen() {
  return <ChartGrid items={ITEMS} />;
}
