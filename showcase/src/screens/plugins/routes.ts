import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "plugins-sortable": { load: () => import("./SortableScreen") },
  "plugins-pdf-viewer": { load: () => import("./PdfViewerScreen") },
  "plugins-i18": { load: () => import("./I18Screen") },
  "plugins-sweet-alerts": { load: () => import("./SweetAlertsScreen") },
  "plugins-idle-timer": { load: () => import("./IdleTimerScreen") },
  "plugins-pass-meter": { load: () => import("./PassMeterScreen") },
  "plugins-clipboard": { load: () => import("./ClipboardScreen") },
  "plugins-tree-view": { load: () => import("./TreeViewScreen") },
  "plugins-masonry": { load: () => import("./MasonryScreen") },
  "plugins-tour": { load: () => import("./TourScreen") },
  "plugins-animation": { load: () => import("./AnimationScreen") },
  "plugins-video-player": { load: () => import("./VideoPlayerScreen") },
  "maps-google": { load: () => import("./MapsGoogleScreen") },
  "maps-vector": { load: () => import("./MapsVectorScreen") },
  "maps-leaflet": { load: () => import("./MapsLeafletScreen") },
};
