import { useEffect, useState } from "react";
import {
  BREADCRUMB_PLACEMENTS,
  LAYOUT_POSITIONS,
  LAYOUT_WIDTHS,
  NAV_LAYOUT_OPTIONS,
  SHOWCASE_BRAND,
  SIDEBAR_COLORS,
  SIDEBAR_SIZES,
  THEME_OPTIONS,
  TOPBAR_COLORS,
  type AppearancePrefs,
} from "@/appearance/options";
import type { ShellAppearance } from "@/appearance/useShellAppearance";
import { Icon } from "../Icon";
import { AccentPicker } from "./AccentPicker";
import { MiniShell, type ThumbFill } from "./MiniShell";
import { OptionGrid } from "./OptionGrid";

const PANEL_ID = "appearance-panel";

type SidebarThumbSize = "default" | "compact" | "rail" | "hidden";

const SIDEBAR_SIZE_THUMB: Record<
  AppearancePrefs["sidebarSize"],
  SidebarThumbSize
> = {
  default: "default",
  compact: "compact",
  "on-hover": "rail",
  offcanvas: "hidden",
};

/** Cores de sidebar/topbar que cada esquema de cor ilustra na miniatura. */
const SCHEME_THUMBS: Record<
  AppearancePrefs["theme"],
  { sidebar: ThumbFill; topbar: ThumbFill }
> = {
  light: { sidebar: "light", topbar: "light" },
  dark: { sidebar: "dark", topbar: "dark" },
  "semi-dark": { sidebar: "dark", topbar: "light" },
};

/** Fecha o painel com `Esc` enquanto estiver aberto. */
function useCloseOnEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
}

/** Botão flutuante que abre o customizer de aparência, no estilo do Velzon. */
export function AppearanceFab({
  prefs,
  setPref,
  reset,
  isCustomized,
}: ShellAppearance) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useCloseOnEscape(open, close);

  const isVertical = prefs.navLayout === "vertical";
  /** O painel fica fora do `AppShell`; replica os atributos para herdar os tokens do tema. */
  const scopeTheme = prefs.theme === "semi-dark" ? "light" : prefs.theme;

  return (
    <div
      data-ds-brand={SHOWCASE_BRAND}
      data-ds-theme={scopeTheme}
      className="contents"
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open theme customizer"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        className="fixed right-6 bottom-12 z-[70] inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-ds-primary text-ds-on-primary shadow-ds-product transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
      >
        <Icon
          name="tabler:settings"
          className="size-6 animate-[spin_8s_linear_infinite] motion-reduce:animate-none"
        />
      </button>

      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-[80] bg-ds-surface-black/40 transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id={PANEL_ID}
        role="dialog"
        aria-label="Theme customizer"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[90] flex w-[min(100vw,22rem)] flex-col border-l border-ds-hairline bg-ds-canvas text-ds-ink shadow-ds-product transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-start justify-between gap-3 bg-ds-primary px-5 py-4 text-ds-on-primary">
          <div>
            <h2 className="m-0 font-ds-text text-ds-body font-semibold text-inherit">
              Theme Customizer
            </h2>
            <p className="mt-0.5 mb-0 font-ds-text text-ds-caption opacity-80">
              Choose your preferred settings
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close theme customizer"
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-inherit transition-colors hover:bg-ds-on-primary/15"
          >
            <Icon name="tabler:x" className="size-5" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-5">
          <OptionGrid
            title="Layout"
            options={NAV_LAYOUT_OPTIONS}
            value={prefs.navLayout}
            onChange={(value) => setPref("navLayout", value)}
            renderPreview={(option) => (
              <MiniShell
                navLayout={option.id}
                sidebar={prefs.sidebarColor}
                topbar={prefs.topbarColor}
              />
            )}
          />

          <OptionGrid
            title="Color Scheme"
            options={THEME_OPTIONS}
            value={prefs.theme}
            onChange={(value) => setPref("theme", value)}
            renderPreview={(option) => (
              <MiniShell
                sidebar={SCHEME_THUMBS[option.id].sidebar}
                topbar={SCHEME_THUMBS[option.id].topbar}
              />
            )}
          />

          <AccentPicker
            value={prefs.accent}
            onChange={(value) => setPref("accent", value)}
          />

          <OptionGrid
            title="Breadcrumb"
            columns={2}
            options={BREADCRUMB_PLACEMENTS}
            value={prefs.breadcrumb}
            onChange={(value) => setPref("breadcrumb", value)}
            renderPreview={(option) => (
              <MiniShell
                navLayout={prefs.navLayout}
                breadcrumb={option.id}
                sidebar={prefs.sidebarColor}
              />
            )}
          />

          <OptionGrid
            title="Layout Width"
            columns={2}
            options={LAYOUT_WIDTHS}
            value={prefs.width}
            onChange={(value) => setPref("width", value)}
            renderPreview={(option) => (
              <MiniShell
                navLayout={prefs.navLayout}
                boxed={option.id === "boxed"}
                sidebar={prefs.sidebarColor}
              />
            )}
          />

          <OptionGrid
            title="Layout Position"
            columns={2}
            options={LAYOUT_POSITIONS}
            value={prefs.position}
            onChange={(value) => setPref("position", value)}
            renderPreview={(option) => (
              <MiniShell
                navLayout={prefs.navLayout}
                scrollable={option.id === "scrollable"}
                sidebar={prefs.sidebarColor}
              />
            )}
          />

          <OptionGrid
            title="Topbar Color"
            columns={2}
            options={TOPBAR_COLORS}
            value={prefs.topbarColor}
            onChange={(value) => setPref("topbarColor", value)}
            renderPreview={(option) => (
              <MiniShell
                navLayout={prefs.navLayout}
                topbar={option.id}
                sidebar={prefs.sidebarColor}
              />
            )}
          />

          {isVertical ? (
            <>
              <OptionGrid
                title="Sidebar Size"
                columns={2}
                options={SIDEBAR_SIZES}
                value={prefs.sidebarSize}
                onChange={(value) => setPref("sidebarSize", value)}
                renderPreview={(option) => (
                  <MiniShell
                    sidebarSize={SIDEBAR_SIZE_THUMB[option.id]}
                    sidebar={prefs.sidebarColor}
                    topbar={prefs.topbarColor}
                  />
                )}
              />

              <OptionGrid
                title="Sidebar Color"
                options={SIDEBAR_COLORS}
                value={prefs.sidebarColor}
                onChange={(value) => setPref("sidebarColor", value)}
                renderPreview={(option) => (
                  <MiniShell sidebar={option.id} topbar={prefs.topbarColor} />
                )}
              />
            </>
          ) : null}
        </div>

        <footer className="border-t border-ds-hairline px-5 py-4">
          <button
            type="button"
            onClick={reset}
            disabled={!isCustomized}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-ds-sm border border-ds-hairline bg-transparent px-4 py-2 font-ds-text text-ds-body font-medium text-ds-ink transition-colors hover:bg-ds-surface-pearl disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon name="tabler:refresh" className="size-4" />
            Reset to default
          </button>
        </footer>
      </aside>
    </div>
  );
}
