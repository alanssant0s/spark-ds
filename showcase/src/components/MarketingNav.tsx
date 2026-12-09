import type { ReactNode } from "react";
import { BrandLockup } from "@innova/design-system";

type MarketingNavProps = {
  surface?: "parchment" | "canvas";
  /** Clique na logo → home da LP. */
  onLogoClick?: () => void;
  /** Center / trailing nav links for this page. */
  children: ReactNode;
  /** Right-side actions (CTAs, bag, etc.). */
  actions?: ReactNode;
};

/**
 * Sticky page chrome under the showcase black bar.
 * Page-specific menus live here; Landing ↔ Store ↔ Components
 * navigation is handled by ShowcaseChrome.
 *
 * On small screens the page links scroll horizontally instead of vanishing.
 */
export function MarketingNav({
  surface = "canvas",
  onLogoClick,
  children,
  actions,
}: MarketingNavProps) {
  const surfaceClass =
    surface === "parchment"
      ? "border-black/5 bg-ds-canvas-parchment/80"
      : "border-black/5 bg-ds-canvas/80";

  return (
    <div
      className={`sticky top-[88px] z-40 border-b px-4 py-3 backdrop-blur-[20px] backdrop-saturate-[180%] sm:px-6 ${surfaceClass}`}
    >
      <div className="mx-auto flex max-w-[1100px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex items-center justify-between gap-3">
          <BrandLockup size={28} onClick={onLogoClick} />
          <div className="flex shrink-0 items-center gap-2 sm:hidden">{actions}</div>
        </div>
        <nav
          className="-mx-4 flex min-w-0 items-center gap-4 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] sm:mx-0 sm:gap-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Menu da página"
        >
          {children}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">{actions}</div>
      </div>
    </div>
  );
}

export const marketingNavLinkClass =
  "shrink-0 whitespace-nowrap font-ds-text text-ds-button-utility tracking-[-0.224px] transition-colors text-ds-ink-muted-80 hover:text-ds-primary";

export const marketingNavLinkActiveClass =
  "shrink-0 whitespace-nowrap font-ds-text text-ds-button-utility tracking-[-0.224px] font-semibold text-ds-ink";
