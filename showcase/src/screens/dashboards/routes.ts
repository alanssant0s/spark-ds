import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  index: { load: () => import("./EcommerceScreen") },
  "dashboard-analytics": { load: () => import("./AnalyticsScreen") },
  "dashboard-crm": { load: () => import("./CrmScreen") },
  "dashboard-finance": { load: () => import("./FinanceScreen") },
  "dashboard-projects": { load: () => import("./ProjectsScreen") },
  "widgets-statistics": { load: () => import("./StatisticsScreen") },
  "widgets-charts": { load: () => import("./WidgetsChartsScreen") },
  "widgets-mixed": { load: () => import("./WidgetsMixedScreen") },
  "widgets-social": { load: () => import("./WidgetsSocialScreen") },
  "widgets-weather": { load: () => import("./WidgetsWeatherScreen") },
};
