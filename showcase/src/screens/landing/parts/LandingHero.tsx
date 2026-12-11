import { Badge, Button, DS_BRANDS } from "@ds";
import { Icon } from "@/components/Icon";
import { DEMO_SLUG, HERO_IMAGE, TECH_STACK } from "../data";
import { openRoute, scrollToSection } from "../lib";
import { BrowserFrame } from "./BrowserFrame";
import { LANDING_CONTAINER } from "./Section";

/** Hero com título, CTAs, pilha tecnológica e a captura do dashboard emergindo do fundo em degradê. */
export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-linear-to-b from-ds-primary/10 via-ds-secondary/5 to-transparent"
      />
      <div className={`${LANDING_CONTAINER} relative text-center`}>
        <Badge tone="primary" className="mb-6 gap-1.5 px-3 py-1 text-ds-caption">
          <Icon name="tabler:sparkles" className="size-3.5" />
          React 19 · Tailwind v4 · {DS_BRANDS.length} brands
        </Badge>
        <h1 className="mx-auto max-w-3xl font-ds-secondary text-4xl font-bold leading-[1.1] text-ds-ink md:text-6xl">
          The admin theme that{" "}
          <span className="bg-linear-to-r from-ds-primary to-ds-secondary bg-clip-text text-transparent">
            changes brand
          </span>{" "}
          in one click
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-ds-text text-lg leading-relaxed text-ds-ink-muted-80 md:text-xl">
          Spark DS is a multi-brand React design system with hundreds of ready-made screens — dashboards, CRM, HRM,
          ecommerce and more — all driven by semantic design tokens.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" onClick={() => openRoute(DEMO_SLUG)}>
            Explore the live demo
          </Button>
          <Button size="lg" variant="secondary" onClick={() => scrollToSection("brands")}>
            Try the brand switcher
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3" aria-label="Built with">
          {TECH_STACK.map((tech) => (
            <li
              key={tech.label}
              className="inline-flex items-center gap-2 font-ds-text text-ds-caption font-semibold text-ds-ink-muted-48"
            >
              <Icon name={tech.icon} className="size-4.5" />
              {tech.label}
            </li>
          ))}
        </ul>
      </div>
      <div className={`${LANDING_CONTAINER} relative mt-14 md:mt-20`}>
        <BrowserFrame src={HERO_IMAGE} alt="Spark DS HRM attendance" className="shadow-2xl" />
      </div>
    </section>
  );
}
