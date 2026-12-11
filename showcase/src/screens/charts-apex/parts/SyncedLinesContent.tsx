import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

/** "Syncing charts": dois gráficos do mesmo `group` compartilham o cursor e o tooltip. */
export function SyncedLinesContent({ first, second }: { first: ChartSpec; second: ChartSpec }) {
  return (
    <>
      <ChartView spec={first} />
      <ChartView spec={second} />
    </>
  );
}
