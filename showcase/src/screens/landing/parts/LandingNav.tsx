import { BrandLockup, Button, IconButton, type DsTheme } from "@ds";
import { Icon } from "@/components/Icon";
import { DEMO_SLUG, NAV_LINKS } from "../data";
import { openRoute, scrollToSection } from "../lib";
import { LANDING_CONTAINER } from "./Section";

type LandingNavProps = {
  theme: DsTheme;
  onToggleTheme: () => void;
};

/** Barra fixa no topo com blur: logo, âncoras das seções, modo escuro e CTA. */
export function LandingNav({ theme, onToggleTheme }: LandingNavProps) {
  const dark = theme === "dark";
  return (
    <header className="sticky top-0 z-40 border-b border-ds-hairline bg-ds-canvas/80 backdrop-blur-md">
      <div className={`${LANDING_CONTAINER} flex h-16 items-center justify-between gap-6`}>
        <BrandLockup size={30} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Spark DS" />
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="cursor-pointer rounded-ds-sm border-0 bg-transparent px-3 py-2 font-ds-text text-ds-body font-semibold text-ds-ink-muted-80 transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
            >
              {link.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <IconButton
            label={dark ? "Use light theme" : "Use dark theme"}
            size="md"
            onClick={onToggleTheme}
          >
            <Icon name={dark ? "tabler:sun" : "tabler:moon"} />
          </IconButton>
          <Button size="sm" onClick={() => openRoute(DEMO_SLUG)}>
            Live demo
          </Button>
        </div>
      </div>
    </header>
  );
}
