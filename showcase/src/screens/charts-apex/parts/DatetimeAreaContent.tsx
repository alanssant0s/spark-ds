import { useMemo, useState } from "react";
import { Button } from "@ds";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";
import { timePoints, type TimePoint } from "./seriesPoints";
import { ToolbarButtons } from "./ToolbarButtons";

const RANGES = ["1M", "6M", "1Y", "YTD", "ALL"] as const;
type RangeKey = (typeof RANGES)[number];

const MONTHS_IN_HALF_YEAR = 6;

/** Início da janela, contado a partir do último ponto da série. */
function rangeStart(range: RangeKey, last: Date, first: number): number {
  const start = new Date(last);
  switch (range) {
    case "1M":
      start.setMonth(last.getMonth() - 1);
      return start.getTime();
    case "6M":
      start.setMonth(last.getMonth() - MONTHS_IN_HALF_YEAR);
      return start.getTime();
    case "1Y":
      start.setFullYear(last.getFullYear() - 1);
      return start.getTime();
    case "YTD":
      return new Date(last.getFullYear(), 0, 1).getTime();
    case "ALL":
      return first;
  }
}

/** "Area Chart - Datetime X-axis": botões de intervalo filtram a série. */
export function DatetimeAreaContent({ spec }: { spec: ChartSpec }) {
  const points = useMemo(() => timePoints(spec), [spec]);
  // O original marca "1Y" mas só filtra no primeiro clique; mantemos a série completa até lá.
  const [active, setActive] = useState<RangeKey>("1Y");
  const [filtered, setFiltered] = useState<boolean>(false);

  const visible = useMemo<TimePoint[]>(() => {
    if (!filtered) return [...points];
    const last = points[points.length - 1];
    const first = points[0];
    if (!last || !first) return [];
    const start = rangeStart(active, new Date(last[0]), first[0]);
    return points.filter(([timestamp]) => timestamp >= start);
  }, [points, active, filtered]);

  const series = useMemo(() => [{ name: "Paces", data: visible }], [visible]);

  return (
    <>
      <ToolbarButtons>
        {RANGES.map((range) => (
          <Button
            key={range}
            size="sm"
            variant={range === active ? "primary" : "pearl"}
            aria-pressed={range === active}
            onClick={() => {
              setActive(range);
              setFiltered(true);
            }}
          >
            {range}
          </Button>
        ))}
      </ToolbarButtons>
      <ChartView spec={spec} series={series} />
    </>
  );
}
