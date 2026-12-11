import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "pages-about-us": { load: () => import("./AboutUsScreen") },
  "pages-contact-us": { load: () => import("./ContactUsScreen") },
  "pages-pricing": { load: () => import("./PricingScreen") },
  "pages-empty": { load: () => import("./EmptyScreen") },
  "pages-timeline": { load: () => import("./TimelineScreen") },
  "pages-gallery": { load: () => import("./GalleryScreen") },
  "pages-faq": { load: () => import("./FaqScreen") },
  "pages-sitemap": { load: () => import("./SitemapScreen") },
  "pages-search-results": { load: () => import("./SearchResultsScreen") },
  "pages-coming-soon": { load: () => import("./ComingSoonScreen"), layout: "bare" },
  "pages-privacy-policy": { load: () => import("./PrivacyPolicyScreen") },
  "pages-terms-conditions": { load: () => import("./TermsConditionsScreen") },
  "icons-tabler": { load: () => import("./IconScreens").then((m) => ({ default: m.IconsTablerScreen })) },
  "icons-lucide": { load: () => import("./IconScreens").then((m) => ({ default: m.IconsLucideScreen })) },
  "icons-remix": { load: () => import("./IconScreens").then((m) => ({ default: m.IconsRemixScreen })) },
  "icons-solar-duotone": { load: () => import("./IconScreens").then((m) => ({ default: m.IconsSolarScreen })) },
  "icons-flags": { load: () => import("./FlagsScreen") },
};
