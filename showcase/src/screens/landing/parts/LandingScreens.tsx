import { useState } from "react";
import { Button, Tabs } from "@ds";
import { Icon } from "@/components/Icon";
import { SCREENSHOTS } from "../data";
import { openRoute } from "../lib";
import { BrowserFrame } from "./BrowserFrame";
import { Section, SectionHeading } from "./Section";

const TAB_ITEMS = SCREENSHOTS.map(({ id, label }) => ({ id, label }));

/** Galeria em abas com capturas das telas do tema e atalho para abrir cada uma no app. */
export function LandingScreens() {
  const [activeId, setActiveId] = useState(SCREENSHOTS[0].id);
  const active = SCREENSHOTS.find((shot) => shot.id === activeId) ?? SCREENSHOTS[0];

  return (
    <Section id="screens">
      <SectionHeading
        eyebrow="Screens"
        title="Real apps, not empty mockups"
        description="Every screen below is a live route in this project — open it and click around."
      />
      <div className="mb-8 flex justify-center overflow-x-auto">
        <Tabs items={TAB_ITEMS} value={activeId} onChange={setActiveId} />
      </div>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h3 className="font-ds-secondary text-2xl font-bold text-ds-ink">{active.title}</h3>
          <p className="mt-3 font-ds-text text-lg leading-relaxed text-ds-ink-muted-80">{active.description}</p>
          <Button className="mt-6 gap-2" onClick={() => openRoute(active.slug)}>
            Open this screen
            <Icon name="tabler:arrow-right" />
          </Button>
        </div>
        <BrowserFrame src={active.image} alt={`${active.title} screenshot`} address={`spark-ds.app/#${active.slug}`} />
      </div>
    </Section>
  );
}
