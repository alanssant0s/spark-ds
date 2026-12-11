import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "ui-accordions": { load: () => import("./AccordionsScreen") },
  "ui-alerts": { load: () => import("./AlertsScreen") },
  "ui-buttons": { load: () => import("./ButtonsScreen") },
  "ui-badges": { load: () => import("./BadgesScreen") },
  "ui-colors": { load: () => import("./ColorsScreen") },
  "ui-breadcrumb": { load: () => import("./BreadcrumbScreen") },
  "ui-cards": { load: () => import("./CardsScreen") },
  "ui-carousel": { load: () => import("./CarouselScreen") },
  "ui-collapse": { load: () => import("./CollapseScreen") },
  "ui-images": { load: () => import("./ImagesScreen") },
  "ui-dropdowns": { load: () => import("./DropdownsScreen") },
  "ui-videos": { load: () => import("./VideosScreen") },
  "ui-links": { load: () => import("./LinksScreen") },
};
