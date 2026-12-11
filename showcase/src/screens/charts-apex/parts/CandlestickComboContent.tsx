import type { ApexOptions } from "apexcharts";
import { role, type ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

const UNLINKED_BRUSH_TARGET = "candles";

/** Seleção inicial do volume: 20 Jan a 10 Dec de 2017. */
const SELECTION_START = new Date("20 Jan 2017").getTime();
const SELECTION_END = new Date("10 Dec 2017").getTime();
const SELECTION_OPACITY = 0.15;
const SELECTION_STROKE_WIDTH = 1;
const SELECTION_DASH = 3;

const VOLUME_OPTIONS: ApexOptions = {
  chart: {
    // No original o brush aponta para um id que não existe: a seleção aparece, mas as velas não recebem zoom.
    brush: { enabled: true, target: UNLINKED_BRUSH_TARGET },
    selection: {
      enabled: true,
      xaxis: { min: SELECTION_START, max: SELECTION_END },
      fill: { color: role("primary"), opacity: SELECTION_OPACITY },
      stroke: { color: role("primary"), width: SELECTION_STROKE_WIDTH, dashArray: SELECTION_DASH },
    },
  },
};

/** "Combo Candlestick Charts": velas no topo e volume em baixo, que atua como brush do gráfico de velas. */
export function CandlestickComboContent({ candles, volume }: { candles: ChartSpec; volume: ChartSpec }) {
  return (
    <>
      <ChartView spec={candles} />
      <ChartView spec={volume} options={VOLUME_OPTIONS} />
    </>
  );
}
