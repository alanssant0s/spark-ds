import { Icon } from "@/components/Icon";
import { FEATURES } from "../data";
import { Section, SectionHeading } from "./Section";

/** Grade de recursos: ícone, título e descrição curta. */
export function LandingFeatures() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need to ship an admin product"
        description="A cohesive system instead of a pile of templates: tokens, components and complete screens that already work together."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <li
            key={feature.title}
            className="ds-card rounded-ds-lg border border-ds-hairline bg-ds-canvas p-6 transition-transform hover:-translate-y-1"
          >
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-ds-md bg-ds-primary/10 text-xl text-ds-primary">
              <Icon name={feature.icon} />
            </span>
            <h3 className="font-ds-secondary text-lg font-semibold text-ds-ink">{feature.title}</h3>
            <p className="mt-2 font-ds-text text-ds-body leading-relaxed text-ds-ink-muted-80">{feature.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
