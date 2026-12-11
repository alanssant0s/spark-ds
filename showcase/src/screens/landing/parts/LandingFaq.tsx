import { Accordion } from "@ds";
import { FAQ } from "../data";
import { Section, SectionHeading } from "./Section";

const ACCORDION_ITEMS = FAQ.map((entry) => ({ id: entry.id, title: entry.question, content: entry.answer }));

export function LandingFaq() {
  return (
    <Section id="faq">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <div className="mx-auto max-w-3xl">
        <Accordion items={ACCORDION_ITEMS} defaultOpenIds={[FAQ[0].id]} />
      </div>
    </Section>
  );
}
