import { Button } from "@ds";
import { DEMO_SLUG } from "../data";
import { openRoute } from "../lib";
import { LANDING_CONTAINER } from "./Section";

/** Primeira página de componentes do showcase. */
const COMPONENTS_SLUG = "ui-buttons";

/** Chamada final em faixa degradê. */
export function LandingCta() {
  return (
    <section className="pb-16 md:pb-24">
      <div className={LANDING_CONTAINER}>
        <div className="relative overflow-hidden rounded-ds-lg bg-linear-to-br from-ds-primary via-ds-secondary to-ds-info px-6 py-14 text-center md:px-12 md:py-20">
          <div aria-hidden className="absolute inset-0 bg-ds-ink/20" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-ds-secondary text-3xl font-bold leading-tight text-white md:text-4xl">
              Build your next admin product on Spark DS
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-ds-text text-lg text-white/85">
              Start from a complete, themeable foundation and spend your time on what makes your product different.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" variant="pearl" onClick={() => openRoute(DEMO_SLUG)}>
                Explore the live demo
              </Button>
              <Button size="lg" variant="ghost" onDark className="border border-white/50 text-white!" onClick={() => openRoute(COMPONENTS_SLUG)}>
                Browse the components
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
