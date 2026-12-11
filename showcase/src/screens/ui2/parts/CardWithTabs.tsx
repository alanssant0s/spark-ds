import { useId, useState } from "react";
import { CatalogCard } from "@/components/blocks/CatalogCard";
import { CARD_TABS, CARD_TABS_DEFAULT_ID } from "@/data/ui2/tabs";
import { TabNav } from "./TabNav";
import { TabPanel } from "./TabPanel";

/** Abas dentro do cabeçalho do cartão (último cartão da página). */
export function CardWithTabs() {
  const idPrefix = useId();
  const [activeId, setActiveId] = useState(CARD_TABS_DEFAULT_ID);
  const active = CARD_TABS.find((item) => item.id === activeId) ?? CARD_TABS[0];

  return (
    <CatalogCard
      title="Card with Tabs"
      actions={
        <TabNav
          items={CARD_TABS}
          activeId={activeId}
          onSelect={setActiveId}
          variant="underline"
          display="icon-mobile"
          idPrefix={idPrefix}
          className="border-b-0"
        />
      }
    >
      <TabPanel item={active} idPrefix={idPrefix} />
    </CatalogCard>
  );
}
