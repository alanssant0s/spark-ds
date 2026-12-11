import { useState } from "react";
import { Button } from "@ds";
import { ApexChart } from "@/components/charts/ApexChart";
import { chartRoles } from "@/data/charts-other/chartRoles";
import { categoryXAxis, legendTop, MONTHS_LONG, NO_ANIMATION } from "@/data/charts-other/shared";
import {
  formatThousands,
  TIMELINE_DATA,
  TIMELINE_SERIES_NAMES,
  TIMELINE_YEARS,
  type TimelineYear,
} from "@/data/charts-other/timelineBar";

const TIMELINE_CHART_HEIGHT = 420;
const COLUMN_WIDTH = "55%";
const COLUMN_RADIUS = 3;
const DEFAULT_YEAR: TimelineYear = TIMELINE_YEARS[TIMELINE_YEARS.length - 1];

/** "Timeline Bar Chart": o seletor de ano do ECharts vira botões; cada ano troca as 3 séries. */
export function TimelineBarChart() {
  const [year, setYear] = useState<TimelineYear>(DEFAULT_YEAR);
  const series = TIMELINE_SERIES_NAMES.map((name, index) => ({ name, data: TIMELINE_DATA[year][index] }));

  return (
    <div>
      <div role="group" aria-label="Year" className="mb-3 flex flex-wrap justify-center gap-1.5">
        {TIMELINE_YEARS.map((candidate) => (
          <Button
            key={candidate}
            size="sm"
            variant={candidate === year ? "primary" : "pearl"}
            aria-pressed={candidate === year}
            onClick={() => setYear(candidate)}
          >
            {candidate}
          </Button>
        ))}
      </div>
      <ApexChart
        type="bar"
        series={series}
        height={TIMELINE_CHART_HEIGHT}
        buildOptions={(palette) => {
          const roles = chartRoles(palette);
          return {
            chart: NO_ANIMATION,
            colors: [roles.primary, roles.delta, roles.gamma],
            title: { text: String(year), align: "left", style: { fontSize: "13px", color: roles.text } },
            plotOptions: { bar: { columnWidth: COLUMN_WIDTH, borderRadius: COLUMN_RADIUS } },
            stroke: { width: 0 },
            legend: { ...legendTop(roles), horizontalAlign: "right" },
            xaxis: categoryXAxis(MONTHS_LONG, roles),
            yaxis: { labels: { formatter: formatThousands, style: { colors: roles.text } } },
          };
        }}
      />
    </div>
  );
}
