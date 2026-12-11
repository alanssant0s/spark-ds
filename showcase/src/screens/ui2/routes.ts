import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "ui-list-group": { load: () => import("./ListGroupScreen") },
  "ui-modals": { load: () => import("./ModalsScreen") },
  "ui-offcanvas": { load: () => import("./OffcanvasScreen") },
  "ui-notifications": { load: () => import("./NotificationsScreen") },
  "ui-pagination": { load: () => import("./PaginationScreen") },
  "ui-placeholders": { load: () => import("./PlaceholdersScreen") },
  "ui-progress": { load: () => import("./ProgressScreen") },
  "ui-spinners": { load: () => import("./SpinnersScreen") },
  "ui-tabs": { load: () => import("./TabsScreen") },
  "ui-tooltips": { load: () => import("./TooltipsScreen") },
  "ui-typography": { load: () => import("./TypographyScreen") },
  "ui-popovers": { load: () => import("./PopoversScreen") },
  "ui-scrollspy": { load: () => import("./ScrollspyScreen") },
  "ui-utilities": { load: () => import("./UtilitiesScreen") },
};
