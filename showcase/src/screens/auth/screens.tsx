import type { ComponentType } from "react";
import { AUTH_KINDS, AUTH_VARIANTS, authSlug } from "@/data/auth/authCopy";
import { ERROR_PAGES } from "@/data/auth/errorPages";
import { AuthPage } from "./AuthPage";
import { ErrorPageTemplate, MaintenancePageTemplate } from "./parts/ErrorPageTemplate";

/** `slug → componente` das 27 telas de auth e das 7 páginas de erro (cada uma é uma composição fina). */
export const authScreens: Record<string, ComponentType> = {};

for (const variant of AUTH_VARIANTS) {
  for (const kind of AUTH_KINDS) {
    authScreens[authSlug(variant, kind)] = function AuthScreen() {
      return <AuthPage variant={variant} kind={kind} />;
    };
  }
}

for (const [slug, page] of Object.entries(ERROR_PAGES)) {
  authScreens[slug] = function ErrorScreen() {
    return <ErrorPageTemplate page={page} />;
  };
}

authScreens["error-maintenance"] = MaintenancePageTemplate;
