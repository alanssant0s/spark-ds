import type { RouteMap } from "@/routes/types";

/** Landing page do tema: tela cheia, sem sidebar nem atalhos do showcase. */
export const routes: RouteMap = {
  landing: { layout: "standalone", load: () => import("./LandingPage") },
};
