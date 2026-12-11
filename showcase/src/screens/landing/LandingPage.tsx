import { useState } from "react";
import type { DsTheme } from "@ds";
import { brandAccentStyle, useBrandFonts } from "./lib";
import { LandingAppearance } from "./parts/LandingAppearance";
import { LandingBrands } from "./parts/LandingBrands";
import { LandingComponents } from "./parts/LandingComponents";
import { LandingCta } from "./parts/LandingCta";
import { LandingFaq } from "./parts/LandingFaq";
import { LandingFeatures } from "./parts/LandingFeatures";
import { LandingFooter } from "./parts/LandingFooter";
import { LandingHero } from "./parts/LandingHero";
import { LandingNav } from "./parts/LandingNav";
import { LandingScreens } from "./parts/LandingScreens";
import { LandingStats } from "./parts/LandingStats";

/** Landing page do tema: apresenta marcas, telas e componentes. O modo escuro vale só para esta página. */
export default function LandingPage() {
  useBrandFonts();
  const [theme, setTheme] = useState<DsTheme>("light");

  return (
    <div
      data-ds-brand="paces"
      data-ds-theme={theme}
      style={brandAccentStyle("paces", theme)}
      className="min-h-screen bg-ds-canvas-parchment font-ds-text text-ds-ink"
    >
      <LandingNav theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main>
        <LandingHero />
        <LandingStats />
        <LandingFeatures />
        <LandingBrands />
        <LandingScreens />
        <LandingAppearance />
        <LandingComponents />
        <LandingFaq />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
