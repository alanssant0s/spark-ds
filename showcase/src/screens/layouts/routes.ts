import type { RouteDefinition, RouteMap, RouteShellOptions } from "@/routes/types";

/** Todas as páginas de layout usam a mesma tela; o slug seleciona a configuração. */
const load: RouteDefinition["load"] = () => import("./LayoutPageScreen");

/** Cria a rota com título/breadcrumb exatos do Paces (a sidebar usa rótulos diferentes). */
function layoutRoute(
  title: string,
  shell?: RouteShellOptions,
  section = "Layouts",
): RouteDefinition {
  return { load, title, breadcrumb: [section, title], ...(shell ? { shell } : {}) };
}

export const routes: RouteMap = {
  "layouts-horizontal": layoutRoute("Horizontal", { navLayout: "horizontal" }),
  "layouts-boxed": layoutRoute("Boxed", { variant: { width: "boxed", sidebarSize: "on-hover" } }),
  "layouts-scrollable": layoutRoute("Scrollable", { variant: { position: "scrollable" } }),
  "layouts-compact": layoutRoute("Compact"),
  "layouts-preloader": layoutRoute("Preloader"),
  "layouts-sidebar-light": layoutRoute("Light Menu", { variant: { sidebarColor: "light" } }),
  "layouts-sidebar-gradient": layoutRoute("Gradient Menu", { variant: { sidebarColor: "gradient" } }),
  "layouts-sidebar-gray": layoutRoute("Gray Menu", { variant: { sidebarColor: "gray" } }),
  "layouts-sidebar-image": layoutRoute("Image Menu", { variant: { sidebarColor: "image" } }),
  "layouts-sidebar-compact": layoutRoute("Compact Sidebar", { variant: { sidebarSize: "compact" } }, "Layout"),
  "layouts-sidebar-on-hover": layoutRoute("On Hover Menu", { variant: { sidebarSize: "on-hover" } }),
  "layouts-sidebar-offcanvas": layoutRoute("Offcanvas Menu", { variant: { sidebarSize: "offcanvas" } }),
  "layouts-sidebar-no-icons": layoutRoute("No Icons with Lines", {
    variant: { sidebarIcons: false, sidebarLines: true },
  }),
  "layouts-sidebar-with-lines": layoutRoute("Sidebar with Lines", { variant: { sidebarLines: true } }, "Base UI"),
  "layouts-topbar-dark": layoutRoute("Topbar Dark", { variant: { topbarColor: "dark" } }),
  "layouts-topbar-gray": layoutRoute("Topbar Gray", { variant: { topbarColor: "gray" } }),
  "layouts-topbar-gradient": layoutRoute("Topbar Gradient", { variant: { topbarColor: "gradient" } }),
};
