import { useCallback, useEffect, useState } from "react";
import {
  applyAccentToDocument,
  applyBrandToDocument,
  getAccent,
  isDsBrand,
  type DsAccentId,
  type DsBrand,
  type DsNavLayout,
  type DsTheme,
} from "@innova/design-system";

const STORAGE_KEY = "innova-ds-shell-appearance";

/** Tema “diurno” lembrado pelo toggle (light ↔ dark ou semi-dark ↔ dark). */
type DsDayTheme = Extract<DsTheme, "light" | "semi-dark">;

type ShellAppearance = {
  brand: DsBrand;
  theme: DsTheme;
  /** Preferência ao sair do dark pelo ícone da topbar. */
  dayTheme: DsDayTheme;
  navLayout: DsNavLayout;
  accent: DsAccentId;
};

const DEFAULTS: ShellAppearance = {
  brand: "apple",
  theme: "light",
  dayTheme: "light",
  navLayout: "vertical",
  accent: "blue",
};

function isTheme(value: string | null): value is DsTheme {
  return value === "light" || value === "dark" || value === "semi-dark";
}

function isDayTheme(value: string | null): value is DsDayTheme {
  return value === "light" || value === "semi-dark";
}

function dayThemeFrom(theme: DsTheme, fallback: DsDayTheme = "light"): DsDayTheme {
  return theme === "dark" ? fallback : theme;
}

function isNavLayout(value: string | null): value is DsNavLayout {
  return (
    value === "vertical" ||
    value === "horizontal" ||
    value === "horizontal-single"
  );
}

function isAccent(value: string | null): value is DsAccentId {
  return (
    value === "blue" ||
    value === "azure" ||
    value === "indigo" ||
    value === "teal" ||
    value === "green" ||
    value === "orange" ||
    value === "pink" ||
    value === "purple"
  );
}

function readFromUrl(): Partial<ShellAppearance> {
  const params = new URLSearchParams(window.location.search);
  const brand = params.get("brand");
  const theme = params.get("theme");
  const nav = params.get("nav");
  const accent = params.get("accent");
  return {
    ...(isDsBrand(brand) ? { brand } : {}),
    ...(isTheme(theme) ? { theme } : {}),
    ...(isNavLayout(nav) ? { navLayout: nav } : {}),
    ...(isAccent(accent) ? { accent } : {}),
  };
}

function readFromStorage(): Partial<ShellAppearance> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<ShellAppearance>;
    const theme = isTheme(parsed.theme ?? null) ? parsed.theme : undefined;
    const dayTheme = isDayTheme(parsed.dayTheme ?? null)
      ? parsed.dayTheme
      : theme
        ? dayThemeFrom(theme)
        : undefined;
    return {
      ...(isDsBrand(parsed.brand ?? null) ? { brand: parsed.brand } : {}),
      ...(theme ? { theme } : {}),
      ...(dayTheme ? { dayTheme } : {}),
      ...(isNavLayout(parsed.navLayout ?? null)
        ? { navLayout: parsed.navLayout }
        : {}),
      ...(isAccent(parsed.accent ?? null) ? { accent: parsed.accent } : {}),
    };
  } catch {
    return {};
  }
}

function resolveAppearance(): ShellAppearance {
  const merged = {
    ...DEFAULTS,
    ...readFromStorage(),
    ...readFromUrl(),
  };
  return {
    ...merged,
    dayTheme: dayThemeFrom(merged.theme, merged.dayTheme ?? "light"),
  };
}

function writeUrl(appearance: ShellAppearance) {
  const url = new URL(window.location.href);
  url.searchParams.set("brand", appearance.brand);
  url.searchParams.set("theme", appearance.theme);
  url.searchParams.set("nav", appearance.navLayout);
  url.searchParams.set("accent", appearance.accent);
  url.searchParams.delete("preset");
  window.history.replaceState(window.history.state, "", url.toString());
}

function writeStorage(appearance: ShellAppearance) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appearance));
}

export function useShellAppearance() {
  const [appearance, setAppearance] = useState<ShellAppearance>(() => {
    if (typeof window === "undefined") return DEFAULTS;
    return resolveAppearance();
  });

  useEffect(() => {
    writeStorage(appearance);
    writeUrl(appearance);
    document.documentElement.setAttribute("data-ds-theme", appearance.theme);
    applyBrandToDocument(appearance.brand);
    applyAccentToDocument(
      getAccent(appearance.accent, appearance.brand),
      appearance.theme,
    );
  }, [appearance]);

  useEffect(() => {
    const onPopState = () => setAppearance(resolveAppearance());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setBrand = useCallback((brand: DsBrand) => {
    setAppearance((prev) => ({ ...prev, brand }));
  }, []);

  const setTheme = useCallback((theme: DsTheme) => {
    setAppearance((prev) => ({
      ...prev,
      theme,
      dayTheme:
        theme === "dark" ? prev.dayTheme : dayThemeFrom(theme, prev.dayTheme),
    }));
  }, []);

  /** Topbar: light↔dark ou semi-dark↔dark (volta ao diurno lembrado). */
  const toggleDark = useCallback(() => {
    setAppearance((prev) => {
      if (prev.theme === "dark") {
        return { ...prev, theme: prev.dayTheme };
      }
      return {
        ...prev,
        dayTheme: dayThemeFrom(prev.theme, prev.dayTheme),
        theme: "dark",
      };
    });
  }, []);

  const setNavLayout = useCallback((navLayout: DsNavLayout) => {
    setAppearance((prev) => ({ ...prev, navLayout }));
  }, []);

  const setAccent = useCallback((accent: DsAccentId) => {
    setAppearance((prev) => ({ ...prev, accent }));
  }, []);

  return {
    brand: appearance.brand,
    theme: appearance.theme,
    dayTheme: appearance.dayTheme,
    navLayout: appearance.navLayout,
    accent: appearance.accent,
    setBrand,
    setTheme,
    toggleDark,
    setNavLayout,
    setAccent,
  };
}
