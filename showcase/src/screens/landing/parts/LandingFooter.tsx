import { BrandLockup } from "@ds";
import { NAV_LINKS } from "../data";
import { scrollToSection } from "../lib";
import { LANDING_CONTAINER } from "./Section";

export function LandingFooter() {
  return (
    <footer className="border-t border-ds-hairline bg-ds-canvas py-10">
      <div className={`${LANDING_CONTAINER} flex flex-col items-center justify-between gap-6 md:flex-row`}>
        <BrandLockup size={26} />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="cursor-pointer border-0 bg-transparent p-0 font-ds-text text-ds-body text-ds-ink-muted-80 transition-colors hover:text-ds-primary"
            >
              {link.label}
            </button>
          ))}
        </nav>
        <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">
          © {new Date().getFullYear()} Spark DS.
        </p>
      </div>
    </footer>
  );
}
