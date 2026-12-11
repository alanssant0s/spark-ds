import { useEffect, useMemo, useState } from "react";
import {
  REALTIME_STEP_MS,
  REALTIME_TICK_MS,
  REALTIME_VALUES,
  REALTIME_WINDOW_POINTS,
} from "@/data/charts-apex/lineRealtime";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";
import { timePoints, type TimePoint } from "./seriesPoints";

/** "Realtime Chart": a cada tick entra o próximo valor da lista fixa, no passo de um dia. */
export function RealtimeLineContent({ spec }: { spec: ChartSpec }) {
  const initial = useMemo(() => timePoints(spec), [spec]);
  const [points, setPoints] = useState<readonly TimePoint[]>(initial);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCursor((current) => current + 1);
    }, REALTIME_TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (cursor === 0) return;
    setPoints((current) => {
      const last = current[current.length - 1];
      const value = REALTIME_VALUES[(cursor - 1) % REALTIME_VALUES.length];
      if (!last || value === undefined) return current;
      return [...current, [last[0] + REALTIME_STEP_MS, value] as const].slice(-REALTIME_WINDOW_POINTS);
    });
  }, [cursor]);

  const series = useMemo(() => [{ data: points.map((point) => [...point]) }], [points]);
  return <ChartView spec={spec} series={series} />;
}
