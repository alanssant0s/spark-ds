import { DROPDOWN_CARDS_BEFORE_CONTENT } from "../../data/ui/dropdowns";
import { CatalogSection } from "./parts/CatalogSection";
import { DropdownButton } from "./parts/DropdownButton";
import { FormDropdownCard, TextDropdownCard } from "./parts/DropdownContentCards";
import { CatalogGrid, ExampleRow } from "./parts/layout";

export default function DropdownsScreen() {
  return (
    <CatalogGrid>
      {DROPDOWN_CARDS_BEFORE_CONTENT.map((card) => (
        <CatalogSection key={card.title} title={card.title} description={card.description}>
          <ExampleRow className="items-start">
            {card.examples.map((example, index) => (
              <DropdownButton key={`${example.label}-${index}`} {...example} />
            ))}
          </ExampleRow>
        </CatalogSection>
      ))}
      <TextDropdownCard />
      <FormDropdownCard />
    </CatalogGrid>
  );
}
