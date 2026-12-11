import { useCallback, useEffect, useMemo, useState } from "react";
import {
  applyAccentToDocument,
  applyBrandToDocument,
  getAccent,
  type AppShellVariant,
} from "@ds";
import type { RouteShellOptions } from "@/routes/types";
import {
  APPEARANCE_DEFAULTS,
  APPEARANCE_KEYS,
  SHOWCASE_BRAND,
  VALID_VALUES,
  type AppearanceKey,
  type AppearancePrefs,
} from "./options";

const STORAGE_KEY = "spark-ds-showcase-appearance";

/** Só o que o usuário mexeu; o resto cai nos padrões da rota e do DS. */
type AppearanceOverrides = Partial<AppearancePrefs>;

/** Mantém apenas chaves conhecidas com valores válidos (o storage pode estar velho ou adulterado). */
function sanitize(input: unknown): AppearanceOverrides {
  if (!input || typeof input !== "object") return {};
  const source = input as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const key of APPEARANCE_KEYS) {
    if ((VALID_VALUES[key] as readonly unknown[]).includes(source[key]))
      result[key] = source[key];
  }
  return result as AppearanceOverrides;
}

function readOverrides(): AppearanceOverrides {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function writeOverrides(overrides: AppearanceOverrides) {
  try {
    if (Object.keys(overrides).length === 0)
      window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    /* storage indisponível: o ajuste vale só nesta sessão */
  }
}

/** Opções que a rota impõe (páginas `layouts-*`), achatadas para o formato do customizer. */
function routePrefs(shell?: RouteShellOptions): AppearanceOverrides {
  const variant: AppShellVariant = shell?.variant ?? {};
  const candidate: AppearanceOverrides = {
    theme: shell?.theme,
    navLayout: shell?.navLayout,
    sidebarColor: variant.sidebarColor,
    topbarColor: variant.topbarColor,
    sidebarSize: variant.sidebarSize,
    width: variant.width,
    position: variant.position,
  };
  return Object.fromEntries(
    Object.entries(candidate).filter(([, value]) => value !== undefined),
  ) as AppearanceOverrides;
}

/**
 * Aparência do shell: padrões do DS < opções da rota < ajustes do usuário.
 * Os ajustes persistem no `localStorage` e valem em todas as páginas.
 */
export function useShellAppearance(routeShell?: RouteShellOptions) {
  const [overrides, setOverrides] =
    useState<AppearanceOverrides>(readOverrides);

  const prefs = useMemo<AppearancePrefs>(
    () => ({ ...APPEARANCE_DEFAULTS, ...routePrefs(routeShell), ...overrides }),
    [routeShell, overrides],
  );

  useEffect(() => writeOverrides(overrides), [overrides]);

  useEffect(() => {
    applyBrandToDocument(SHOWCASE_BRAND);
    applyAccentToDocument(getAccent(prefs.accent, SHOWCASE_BRAND), prefs.theme);
  }, [prefs.accent, prefs.theme]);

  const setPref = useCallback(
    <K extends AppearanceKey>(key: K, value: AppearancePrefs[K]) => {
      setOverrides((previous) => ({ ...previous, [key]: value }));
    },
    [],
  );

  const reset = useCallback(() => setOverrides({}), []);

  return {
    prefs,
    setPref,
    reset,
    isCustomized: Object.keys(overrides).length > 0,
  };
}

export type ShellAppearance = ReturnType<typeof useShellAppearance>;
