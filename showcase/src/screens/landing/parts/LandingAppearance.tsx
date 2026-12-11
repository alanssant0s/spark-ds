import { DARK_PREVIEW_IMAGE, LIGHT_PREVIEW_IMAGE } from "../data";
import { BrowserFrame } from "./BrowserFrame";
import { Section, SectionHeading } from "./Section";

const MODES = [
  { label: "Light", image: LIGHT_PREVIEW_IMAGE },
  { label: "Dark", image: DARK_PREVIEW_IMAGE },
] as const;

/** Compara a mesma tela no tema claro e no escuro. */
export function LandingAppearance() {
  return (
    <Section className="bg-ds-canvas">
      <SectionHeading
        eyebrow="Appearance"
        title="Made for day and night"
        description="Light, dark and semi-dark modes share one set of tokens, so every screen looks right in all of them."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {MODES.map((mode) => (
          <div key={mode.label}>
            <p className="mb-3 text-center font-ds-text text-ds-caption font-bold uppercase tracking-widest text-ds-ink-muted-48">
              {mode.label}
            </p>
            <BrowserFrame src={mode.image} alt={`Calendar in ${mode.label.toLowerCase()} mode`} />
          </div>
        ))}
      </div>
    </Section>
  );
}
