import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { IconPageContent, IconSpecimenSection } from "@/data/pages/iconPages";
import { ActionLink } from "./ActionLink";

function SpecimenSection({ section }: { section: IconSpecimenSection }) {
  return (
    <div className="border-t border-dashed border-ds-hairline p-5 first:border-t-0">
      <h4 className="mb-2">{section.title}</h4>
      <code className="font-mono text-ds-danger">
        {section.code}
      </code>
      {section.rows.map((row, rowIndex) => (
        <div key={rowIndex} className="mt-3 flex flex-wrap items-center gap-3">
          {row.map((icon, index) => (
            <Icon key={`${icon.name}-${index}`} name={icon.name} className={icon.className} />
          ))}
        </div>
      ))}
    </div>
  );
}

export type IconOverviewProps = {
  content: IconPageContent;
};

/** Cartão "Overview": descrição, uso/cores/tamanhos e a lista curada "Icons" do Paces. */
export function IconOverview({ content }: IconOverviewProps) {
  return (
    <Card flush title="Overview" description={content.description}>
      {content.sections.map((section) => (
        <SpecimenSection key={section.title} section={section} />
      ))}
      <div className="border-t border-dashed border-ds-hairline p-5">
        <h4 className="mb-3">Icons</h4>
        <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0 text-center">
          {content.tiles.map((tile) => (
            <li
              key={`${tile.name}-${tile.label}`}
              className="flex size-20 flex-col items-center justify-center gap-3 truncate rounded-ds-sm border border-dashed border-ds-hairline"
            >
              <Icon name={tile.name} className="text-2xl" />
              <span className="block w-full truncate text-center font-semibold">
                {tile.label}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 text-center">
          <ActionLink tone="danger" href={content.viewAll.href} target="_blank" rel="noreferrer">
            {content.viewAll.label}
          </ActionLink>
        </div>
      </div>
    </Card>
  );
}
