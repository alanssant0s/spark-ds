import type { TabContent, TabItemData } from "@/data/ui2/tabs";
import { panelId, tabId } from "./TabNav";

const PARAGRAPH = "font-ds-text text-ds-body text-ds-ink";

function TabContentView({ intro, bullets, outro }: TabContent) {
  if (!bullets) return <p className={PARAGRAPH}>{intro}</p>;
  return (
    <>
      <p className={`mb-2 ${PARAGRAPH}`}>{intro}</p>
      <ul className={`mb-4 list-disc space-y-1 ps-8 ${PARAGRAPH}`}>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {outro ? <p className={PARAGRAPH}>{outro}</p> : null}
    </>
  );
}

/** Painel da aba ativa (os demais não são renderizados). */
export function TabPanel({ item, idPrefix }: { item: TabItemData; idPrefix: string }) {
  return (
    <div role="tabpanel" id={panelId(idPrefix, item.id)} aria-labelledby={tabId(idPrefix, item.id)} tabIndex={0}>
      <TabContentView {...item.content} />
    </div>
  );
}
