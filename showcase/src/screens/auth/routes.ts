import type { RouteMap } from "@/routes/types";

/** Slugs de auth e erro; todos sem sidebar/topbar. As telas são resolvidas por slug em `screens.tsx`. */
const AUTH_SLUGS = [
  "auth-sign-in",
  "auth-sign-up",
  "auth-reset-pass",
  "auth-new-pass",
  "auth-two-factor",
  "auth-lock-screen",
  "auth-success-mail",
  "auth-login-pin",
  "auth-delete-account",
  "auth-card-sign-in",
  "auth-card-sign-up",
  "auth-card-reset-pass",
  "auth-card-new-pass",
  "auth-card-two-factor",
  "auth-card-lock-screen",
  "auth-card-success-mail",
  "auth-card-login-pin",
  "auth-card-delete-account",
  "auth-split-sign-in",
  "auth-split-sign-up",
  "auth-split-reset-pass",
  "auth-split-new-pass",
  "auth-split-two-factor",
  "auth-split-lock-screen",
  "auth-split-success-mail",
  "auth-split-login-pin",
  "auth-split-delete-account",
  "error-400",
  "error-401",
  "error-403",
  "error-404",
  "error-408",
  "error-500",
  "error-maintenance",
] as const;

export const routes: RouteMap = Object.fromEntries(
  AUTH_SLUGS.map((slug) => [
    slug,
    {
      layout: "bare" as const,
      load: () =>
        import("./screens").then(({ authScreens }) => ({ default: authScreens[slug] })),
    },
  ]),
);
