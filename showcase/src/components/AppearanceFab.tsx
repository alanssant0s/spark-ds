import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  DS_ACCENTS,
  DS_BRANDS,
  DS_NAV_LAYOUTS,
  DS_THEMES,
  MoonGlyph,
  SemiDarkGlyph,
  SunGlyph,
  Text,
  getAccent,
  type DsAccentId,
  type DsBrand,
  type DsNavLayout,
  type DsTheme,
} from "@innova/design-system";

const THEME_ICONS: Record<DsTheme, ReactNode> = {
  light: <SunGlyph className="size-5" />,
  dark: <MoonGlyph className="size-5" />,
  "semi-dark": <SemiDarkGlyph className="size-5" />,
};

const THEME_CYCLE: DsTheme[] = ["light", "semi-dark", "dark"];

type AppearanceFabProps = {
  brand: DsBrand;
  theme: DsTheme;
  navLayout: DsNavLayout;
  accent: DsAccentId;
  onBrandChange: (brand: DsBrand) => void;
  onThemeChange: (theme: DsTheme) => void;
  onNavLayoutChange: (navLayout: DsNavLayout) => void;
  onAccentChange: (accent: DsAccentId) => void;
};

function PaletteIcon() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" aria-hidden>
      <path
        d="M12 3.5a8.5 8.5 0 1 0 0 17h1.2a2.3 2.3 0 0 0 0-4.6h-.7a1.5 1.5 0 0 1 0-3h2.8A4.2 4.2 0 0 0 19.5 8.7 7.5 7.5 0 0 0 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="8.2" cy="9.2" r="1.1" fill="currentColor" />
      <circle cx="11.2" cy="7.2" r="1.1" fill="currentColor" />
      <circle cx="14.6" cy="8.4" r="1.1" fill="currentColor" />
      <circle cx="8.8" cy="12.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function AppearanceFab({
  brand,
  theme,
  navLayout,
  accent,
  onBrandChange,
  onThemeChange,
  onNavLayoutChange,
  onAccentChange,
}: AppearanceFabProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const themeAccent = getAccent("blue", brand);
  const accentSuggestions = DS_ACCENTS.filter((item) => item.id !== "blue");

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed right-5 bottom-5 z-[80] flex flex-col items-end gap-3">
      {open ? (
        <div
          className="w-[min(100vw-2.5rem,32rem)] overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas shadow-ds-product"
          role="dialog"
          aria-label="Aparência do showcase"
        >
          <div className="border-b border-ds-hairline px-4 py-3">
            <Text variant="caption-strong">Aparência</Text>
            <Text variant="fine-print" tone="muted-48" className="mt-1 block">
              Variação, tema, navegação e accent
            </Text>
          </div>

          <div className="max-h-[min(70vh,36rem)] space-y-4 overflow-y-auto p-4">
            <section>
              <Text
                variant="fine-print"
                tone="muted-48"
                className="mb-2 block tracking-[0.12em] uppercase"
              >
                Variação
              </Text>
              <div className="grid grid-cols-2 gap-1.5">
                {DS_BRANDS.map((item) => {
                  const selected = brand === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onBrandChange(item.id)}
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-ds-md border px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-ds-primary bg-ds-primary/10"
                          : "border-ds-hairline bg-ds-surface-pearl hover:border-ds-primary/40"
                      }`}
                    >
                      <span className="block font-ds-text text-[13px] font-semibold text-ds-ink">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-ds-text text-[10px] leading-snug text-ds-ink-muted-48">
                        {item.blurb}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <Text
                variant="fine-print"
                tone="muted-48"
                className="mb-2 block tracking-[0.12em] uppercase"
              >
                Tema
              </Text>
              <div className="grid grid-cols-3 gap-1.5">
                {DS_THEMES.map((item) => {
                  const selected = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onThemeChange(item.id)}
                      aria-pressed={selected}
                      aria-label={item.label}
                      title={item.label}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-ds-md border px-2 py-2.5 transition-colors ${
                        selected
                          ? "border-ds-primary bg-ds-primary/10 text-ds-primary"
                          : "border-ds-hairline bg-ds-surface-pearl text-ds-ink-muted-80 hover:border-ds-primary/40 hover:text-ds-ink"
                      }`}
                    >
                      {THEME_ICONS[item.id]}
                      <span className="font-ds-text text-[10px] tracking-[-0.08px]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <Text
                variant="fine-print"
                tone="muted-48"
                className="mb-2 block tracking-[0.12em] uppercase"
              >
                Navegação
              </Text>
              <div className="flex flex-wrap gap-1.5">
                {DS_NAV_LAYOUTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavLayoutChange(item.id)}
                    className={`cursor-pointer rounded-ds-pill px-3 py-1.5 font-ds-text text-[12px] transition-colors ${
                      navLayout === item.id
                        ? "bg-ds-primary text-ds-on-primary"
                        : "bg-ds-surface-pearl text-ds-ink-muted-80 hover:text-ds-ink"
                    }`}
                  >
                    {item.id === "vertical" ? "Barra vertical" : "Barra horizontal"}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <Text
                variant="fine-print"
                tone="muted-48"
                className="mb-2 block tracking-[0.12em] uppercase"
              >
                Accent
              </Text>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  title={`Tema · ${themeAccent.label}`}
                  aria-label={`Cor do tema (${themeAccent.label})`}
                  aria-pressed={accent === "blue"}
                  onClick={() => onAccentChange("blue")}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-ds-md border px-2 py-2 transition-colors ${
                    accent === "blue"
                      ? "border-ds-primary bg-ds-primary/10"
                      : "border-ds-hairline hover:border-ds-primary/40"
                  }`}
                >
                  <span
                    className="size-7 rounded-full border border-black/10 shadow-sm"
                    style={{ backgroundColor: themeAccent.primary }}
                  />
                  <span className="font-ds-text text-[10px] tracking-[-0.08px] text-ds-ink-muted-80">
                    Tema
                  </span>
                </button>
                {accentSuggestions.map((item) => {
                  const selected = accent === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={item.label}
                      aria-label={item.label}
                      aria-pressed={selected}
                      onClick={() => onAccentChange(item.id)}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-ds-md border px-2 py-2 transition-colors ${
                        selected
                          ? "border-ds-primary bg-ds-primary/10"
                          : "border-ds-hairline hover:border-ds-primary/40"
                      }`}
                    >
                      <span
                        className="size-7 rounded-full border border-black/10 shadow-sm"
                        style={{ backgroundColor: item.primary }}
                      />
                      <span className="font-ds-text text-[10px] tracking-[-0.08px] text-ds-ink-muted-80">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            const index = THEME_CYCLE.indexOf(theme);
            const next = THEME_CYCLE[(index + 1) % THEME_CYCLE.length];
            onThemeChange(next);
          }}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-ds-hairline bg-ds-canvas text-ds-ink shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-transform hover:scale-[1.03] active:scale-95"
          aria-label={`Tema: ${theme}. Alternar light / semi-dark / dark`}
          title="Alternar tema"
        >
          {THEME_ICONS[theme]}
        </button>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-ds-primary text-ds-on-primary shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-transform hover:scale-[1.03] active:scale-95"
          aria-label={open ? "Fechar aparência" : "Abrir aparência"}
          aria-expanded={open}
        >
          <PaletteIcon />
        </button>
      </div>
    </div>
  );
}
