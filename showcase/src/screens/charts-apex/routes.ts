import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "charts-apex-area": { load: () => import("./AreaScreen") },
  "charts-apex-bar": { load: () => import("./BarScreen") },
  "charts-apex-bubble": { load: () => import("./BubbleScreen") },
  "charts-apex-candlestick": { load: () => import("./CandlestickScreen") },
  "charts-apex-column": { load: () => import("./ColumnScreen") },
  "charts-apex-heatmap": { load: () => import("./HeatmapScreen") },
  "charts-apex-line": { load: () => import("./LineScreen") },
  "charts-apex-mixed": { load: () => import("./MixedScreen") },
  "charts-apex-timeline": { load: () => import("./TimelineScreen") },
  "charts-apex-boxplot": { load: () => import("./BoxplotScreen") },
  "charts-apex-treemap": { load: () => import("./TreemapScreen") },
  "charts-apex-pie": { load: () => import("./PieScreen") },
  "charts-apex-radar": { load: () => import("./RadarScreen") },
  "charts-apex-radialbar": { load: () => import("./RadialbarScreen") },
  "charts-apex-scatter": { load: () => import("./ScatterScreen") },
  "charts-apex-polar-area": { load: () => import("./PolarAreaScreen") },
  "charts-apex-sparklines": { load: () => import("./SparklinesScreen") },
  "charts-apex-range": { load: () => import("./RangeScreen") },
  "charts-apex-funnel": { load: () => import("./FunnelScreen") },
  "charts-apex-slope": { load: () => import("./SlopeScreen") },
};
