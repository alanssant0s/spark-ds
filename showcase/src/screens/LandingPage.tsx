import { useEffect, useState } from "react";
import { Button } from "@innova/design-system";
import {
  MarketingNav,
  marketingNavLinkClass,
} from "../components/MarketingNav";
import { LandingClosing } from "../components/landing/LandingClosing";
import { LandingFeatures } from "../components/landing/LandingFeatures";
import { LandingHero } from "../components/landing/LandingHero";
import { LandingPillars } from "../components/landing/LandingPillars";

type LandingPageProps = {
  onOpenStore?: () => void;
  onOpenComponents?: () => void;
  onGoHome?: () => void;
};

export function LandingPage({
  onOpenStore,
  onOpenComponents,
  onGoHome,
}: LandingPageProps) {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative">
      <MarketingNav
        surface="parchment"
        onLogoClick={onGoHome}
        actions={
          <>
            <Button
              size="sm"
              variant="pearl"
              className="hidden sm:inline-flex"
              onClick={onOpenStore}
            >
              Store
            </Button>
            <Button size="sm" variant="primary" onClick={onOpenComponents}>
              Components
            </Button>
          </>
        }
      >
        <a href="#overview" className={marketingNavLinkClass}>
          Visão geral
        </a>
        <a href="#temas" className={marketingNavLinkClass}>
          Temas
        </a>
        <a href="#features" className={marketingNavLinkClass}>
          Features
        </a>
        <a href="#pilares" className={marketingNavLinkClass}>
          Pilares
        </a>
      </MarketingNav>

      <LandingHero
        onOpenComponents={onOpenComponents}
        onOpenStore={onOpenStore}
        onGoHome={onGoHome}
      />
      <LandingFeatures
        onOpenComponents={onOpenComponents}
        onOpenStore={onOpenStore}
      />
      <LandingPillars />
      <LandingClosing
        onOpenComponents={onOpenComponents}
        onOpenStore={onOpenStore}
        showSticky={showSticky}
      />
    </main>
  );
}
