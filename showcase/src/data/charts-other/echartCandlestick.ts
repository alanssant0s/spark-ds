import type { ApexOptions } from "apexcharts";
import { BASIC_CANDLE_ROWS, MIXED_CANDLE_ROWS, type EchartCandleRow } from "./candlestickRows";
import { withAlpha } from "./chartRoles";
import { legendTop } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 400;
const MOVING_AVERAGE_WINDOWS = [5, 10, 20, 30] as const;
const MOVING_AVERAGE_OPACITIES = [0.9, 0.5, 0.5, 0.5];
const CLOSE_COLUMN_INDEX = 2;
const MA_LINE_WIDTH = 2;

type CandlePoint = { x: string; y: [number, number, number, number] };
type LinePoint = { x: string; y: number | null };

const BASIC_DATE_PATTERN = /^(\d+) (\w{3})\w*, \d{4}$/;
/** Fração final da série exibida no gráfico misto (`dataZoom: start 50, end 100` do original). */
const MIXED_VISIBLE_START_RATIO = 0.5;
const CATEGORY_TICK_AMOUNT = 10;

/** Rótulo do eixo de categorias: "24 January, 2025" vira "Jan 24"; datas AAAA/M/D ficam como no original. */
function candleLabel(label: string): string {
  const match = BASIC_DATE_PATTERN.exec(label);
  return match ? `${match[2]} ${match[1]}` : label;
}

/** ECharts guarda [abertura, fechamento, mínima, máxima]; o Apex quer [abertura, máxima, mínima, fechamento]. */
export function toApexCandles(rows: readonly EchartCandleRow[]): CandlePoint[] {
  return rows.map(([date, open, close, low, high]) => ({ x: candleLabel(date), y: [open, high, low, close] }));
}

/** Média móvel do fechamento (`calculateMA` do original); janelas incompletas ficam vazias. */
export function movingAverage(rows: readonly EchartCandleRow[], window: number): LinePoint[] {
  return rows.map((row, index) => {
    const x = candleLabel(row[0]);
    if (index < window) return { x, y: null };
    const closes = rows.slice(index - window + 1, index + 1).map((entry) => entry[CLOSE_COLUMN_INDEX]);
    const average = closes.reduce((sum, close) => sum + close, 0) / window;
    return { x, y: Number(average.toFixed(2)) };
  });
}

/** Mantém só a metade final de uma série (as médias móveis já foram calculadas sobre a série inteira). */
const visibleTail = <T,>(items: readonly T[]): T[] => items.slice(Math.floor(items.length * MIXED_VISIBLE_START_RATIO));

const candleAxes = (textColor: string): ApexOptions => ({
  xaxis: {
    type: "category",
    tickAmount: CATEGORY_TICK_AMOUNT,
    labels: { rotate: 0, hideOverlappingLabels: true, style: { colors: textColor } },
    axisTicks: { show: false },
  },
  yaxis: {
    tooltip: { enabled: true },
    labels: { formatter: (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 0 }), style: { colors: textColor } },
  },
});

export const echartCandlestickCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-basic-candlestick", title: "Basic Candlestick Chart", height: CHART_HEIGHT },
    {
      type: "candlestick",
      series: [{ name: "Volume", data: toApexCandles(BASIC_CANDLE_ROWS) }],
      buildOptions: (roles) => ({
        ...candleAxes(roles.text),
        plotOptions: { candlestick: { colors: { upward: roles.gamma, downward: roles.primary } } },
        legend: { show: false },
      }),
    },
  ),
  singleChart(
    { id: "chart-mixed-candlestick", title: "Mixed Candlestick Chart", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "INS", type: "candlestick", data: visibleTail(toApexCandles(MIXED_CANDLE_ROWS)) },
        ...MOVING_AVERAGE_WINDOWS.map((window) => ({
          name: `MA${window}`,
          type: "line",
          data: visibleTail(movingAverage(MIXED_CANDLE_ROWS, window)),
        })),
      ],
      buildOptions: (roles) => {
        const lineColors = [roles.zeta, roles.secondary, roles.gamma, roles.beta];
        return {
          ...candleAxes(roles.text),
          colors: [roles.primary, ...lineColors.map((color, index) => withAlpha(color, MOVING_AVERAGE_OPACITIES[index]))],
          stroke: { width: [1, MA_LINE_WIDTH, MA_LINE_WIDTH, MA_LINE_WIDTH, MA_LINE_WIDTH], curve: "smooth" },
          plotOptions: { candlestick: { colors: { upward: roles.primary, downward: roles.beta } } },
          legend: legendTop(roles),
          markers: { size: 0 },
        };
      },
    },
  ),
];
