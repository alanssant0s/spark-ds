import { candlestickCharts } from "@/data/charts-apex/candlestick";
import { CandlestickComboContent } from "./parts/CandlestickComboContent";
import { ChartGrid, chartItem, pickSpec, type GridEntry } from "./parts/ChartGrid";

const COMBO = pickSpec(candlestickCharts, "combo-candlestick");
const VOLUME = pickSpec(candlestickCharts, "combo-bar-candlestick");

const ITEMS: GridEntry[] = [
  chartItem(pickSpec(candlestickCharts, "simple-candlestick")),
  { id: COMBO.id, title: COMBO.title, content: <CandlestickComboContent candles={COMBO} volume={VOLUME} /> },
  chartItem(pickSpec(candlestickCharts, "x-axis-candlestick")),
  chartItem(pickSpec(candlestickCharts, "candlestick-with-line")),
];

/** Spark: charts-apex-candlestick. */
export default function CandlestickScreen() {
  return <ChartGrid items={ITEMS} />;
}
