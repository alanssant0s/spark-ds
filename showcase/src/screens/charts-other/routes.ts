import type { RouteMap } from "@/routes/types";

const CHARTS_SECTION = "Charts";

/** Título e breadcrumb iguais ao tema Spark ("Spark > Charts > <título>"). */
const chartRoute = (load: RouteMap[string]["load"], title: string): RouteMap[string] => ({
  load,
  title,
  breadcrumb: [CHARTS_SECTION, title],
});

export const routes: RouteMap = {
  "charts-echart-line": chartRoute(() => import("./EchartLineScreen"), "Line Echart"),
  "charts-echart-bar": chartRoute(() => import("./EchartBarScreen"), "Bar Echart"),
  "charts-echart-pie": chartRoute(() => import("./EchartPieScreen"), "Pie Echart"),
  "charts-echart-scatter": chartRoute(() => import("./EchartScatterScreen"), "Scatter Echart"),
  "charts-echart-geo-map": chartRoute(() => import("./EchartGeoMapScreen"), "GEO Maps"),
  "charts-echart-gauge": chartRoute(() => import("./EchartGaugeScreen"), "Gauge Echart"),
  "charts-echart-candlestick": chartRoute(() => import("./EchartCandlestickScreen"), "Candlestick Echart"),
  "charts-echart-area": chartRoute(() => import("./EchartAreaScreen"), "Area Echart"),
  "charts-echart-radar": chartRoute(() => import("./EchartRadarScreen"), "Radar Echart"),
  "charts-echart-heatmap": chartRoute(() => import("./EchartHeatmapScreen"), "Heatmap Echart"),
  "charts-echart-other": chartRoute(() => import("./EchartOtherScreen"), "Other Echart"),
  "charts-chartjs-area": chartRoute(() => import("./ChartjsAreaScreen"), "Area Charts"),
  "charts-chartjs-bar": chartRoute(() => import("./ChartjsBarScreen"), "Bar Charts"),
  "charts-chartjs-line": chartRoute(() => import("./ChartjsLineScreen"), "Line Charts"),
  "charts-chartjs-other": chartRoute(() => import("./ChartjsOtherScreen"), "Other Charts"),
};
