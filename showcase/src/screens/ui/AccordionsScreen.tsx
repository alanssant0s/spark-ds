import { ACCORDION_CARDS, ACCORDION_DEFAULT_OPEN_ID } from "../../data/ui/accordions";
import { AccordionList } from "./parts/AccordionList";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";

const DEFAULT_OPEN_IDS = [ACCORDION_DEFAULT_OPEN_ID];

export default function AccordionsScreen() {
  return (
    <CatalogGrid>
      {ACCORDION_CARDS.map(({ title, ...accordion }) => (
        <CatalogSection key={title} title={title}>
          <AccordionList {...accordion} defaultOpenIds={DEFAULT_OPEN_IDS} />
        </CatalogSection>
      ))}
    </CatalogGrid>
  );
}
