import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import { ApexChart } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { REVIEWS_LAST_30_DAYS } from "@/data/ecommerce/reviews";

const CHART_HEIGHT = 185;
const AREA_OPACITY = 0.3;
const LABEL_ROTATION = -45;
const LABEL_FONT_SIZE = "10px";

const SERIES = [{ name: "Reviews", data: [...REVIEWS_LAST_30_DAYS] }];

const OPTIONS: ApexOptions = {
  chart: { type: "area" },
  grid: { padding: { top: 0, right: 0, bottom: 0, left: 0 } },
  xaxis: {
    categories: REVIEWS_LAST_30_DAYS.map((_, index) => `${index + 1}`),
    labels: { rotate: LABEL_ROTATION, style: { fontSize: LABEL_FONT_SIZE } },
  },
  fill: { opacity: AREA_OPACITY },
  stroke: { curve: "smooth", width: 2 },
  tooltip: { y: { formatter: (value: number) => `${value} Reviews` } },
};

/** Área com as avaliações recebidas por dia nos últimos 30 dias. */
export function ReviewsTrendChart() {
  const buildOptions = useMemo(() => (palette: ChartPalette): ApexOptions => ({ colors: [palette.primary] }), []);
  return <ApexChart type="area" series={SERIES} options={OPTIONS} buildOptions={buildOptions} height={CHART_HEIGHT} />;
}
