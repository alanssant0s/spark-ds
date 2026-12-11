import { Card, cn } from "@ds";
import type { LegalBlock, LegalDocumentData, LegalSection } from "@/data/pages/legal";
import { CornerDecoration } from "./CornerDecoration";

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <p className="font-ds-text text-ds-body text-ds-ink">{block.text}</p>;
    case "list":
      return (
        <ul className="m-0 mt-3 list-disc space-y-1 ps-8 font-ds-text text-ds-body text-ds-ink">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "subheading":
      return <h5 className="font-ds-text text-ds-body font-semibold text-ds-ink">{block.text}</h5>;
    case "contact":
      return (
        <p className={cn("mb-4 font-ds-text text-ds-body text-ds-ink", block.spaced && "mt-7.5")}>
          {block.before}
          <a href={`mailto:${block.email}`} className="text-ds-primary hover:underline">
            {block.email}
          </a>
          .
        </p>
      );
    case "effective":
      return <p className="font-ds-text text-ds-body italic text-ds-ink-muted-48">{block.text}</p>;
  }
}

function Section({ section }: { section: LegalSection }) {
  return (
    <section>
      {section.heading ? (
        <h4 className="mb-2 font-ds-text text-lg font-bold text-ds-ink">{section.heading}</h4>
      ) : null}
      {section.blocks.map((block, index) => (
        <Block key={`${section.id}-${index}`} block={block} />
      ))}
    </section>
  );
}

export type LegalDocumentProps = {
  document: LegalDocumentData;
};

/** Texto legal (política de privacidade, termos): introdução em itálico e seções numeradas. */
export function LegalDocument({ document }: LegalDocumentProps) {
  return (
    <Card className="relative overflow-hidden">
      <CornerDecoration className="w-1/3 min-w-40 opacity-70" />
      <div className="relative flex flex-col gap-y-7.5">
        <p className="-mb-2.5 font-ds-text text-ds-body italic text-ds-ink">{document.intro}</p>
        {document.sections.map((section) => (
          <Section key={section.id} section={section} />
        ))}
      </div>
    </Card>
  );
}
