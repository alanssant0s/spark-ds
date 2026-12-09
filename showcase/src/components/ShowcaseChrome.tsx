import { LumenLogo } from "@innova/design-system";
import {
  defaultScreenForArea,
  SHOWCASE_AREAS,
  type ScreenItem,
} from "../navigation/areas";
import type { Area, ScreenId } from "../navigation/types";

export const SHOWCASE_CHROME_HEIGHT_PX = 88;

type ShowcaseChromeProps = {
  area: Area;
  screen: ScreenId;
  screens: ScreenItem[];
  onAreaChange: (area: Area) => void;
  onScreenChange: (screen: ScreenId) => void;
};

export function ShowcaseChrome({
  area,
  screen,
  screens,
  onAreaChange,
  onScreenChange,
}: ShowcaseChromeProps) {
  const activeArea = area === "apps" ? "app" : area;
  let lastGroup: string | undefined;

  return (
    <header
      className="sticky top-0 z-[60] border-b border-white/10 bg-ds-surface-black text-ds-on-dark"
      style={{ height: SHOWCASE_CHROME_HEIGHT_PX }}
    >
      <div className="grid h-11 grid-cols-[auto_1fr] items-center gap-4 px-4 md:px-6">
        <LumenLogo
          size={22}
          className="shrink-0 text-ds-on-dark"
          onClick={() => {
            const home =
              area === "app" || area === "apps"
                ? ("dashboard" as const)
                : defaultScreenForArea(activeArea);
            onScreenChange(home);
          }}
        />
        <nav
          className="flex min-w-0 justify-end gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Áreas do showcase"
        >
          {SHOWCASE_AREAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onAreaChange(item.id)}
              className={`shrink-0 cursor-pointer rounded-ds-pill px-3 py-1.5 font-ds-text text-ds-nav-link tracking-[-0.12px] transition-colors ${
                activeArea === item.id
                  ? "bg-white/15 text-ds-on-dark"
                  : "text-ds-on-dark/55 hover:bg-white/10 hover:text-ds-on-dark"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div
        className="flex h-11 items-center gap-1.5 overflow-x-auto border-t border-white/10 px-4 [scrollbar-width:none] md:px-6 [&::-webkit-scrollbar]:hidden"
        aria-label="Telas da área"
      >
        {screens.map((item, index) => {
          const showGroup = Boolean(item.group && item.group !== lastGroup);
          if (item.group) lastGroup = item.group;

          return (
            <div key={item.id} className="flex shrink-0 items-center gap-1.5">
              {showGroup ? (
                <>
                  {index > 0 ? (
                    <span
                      className="mx-1 h-4 w-px shrink-0 bg-white/15"
                      aria-hidden
                    />
                  ) : null}
                  <span className="mr-1 shrink-0 font-ds-text text-[10px] tracking-[0.12em] text-white/35 uppercase">
                    {item.group}
                  </span>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => onScreenChange(item.id)}
                className={`shrink-0 cursor-pointer rounded-ds-pill px-3 py-1 font-ds-text text-[11px] tracking-[-0.12px] transition-colors ${
                  screen === item.id
                    ? "bg-ds-primary text-ds-on-primary"
                    : "bg-white/10 text-ds-on-dark/85 hover:bg-white/20"
                }`}
              >
                {item.label}
              </button>
            </div>
          );
        })}
      </div>
    </header>
  );
}
