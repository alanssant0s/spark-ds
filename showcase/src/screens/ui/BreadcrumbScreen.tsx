import { BREADCRUMB_CARDS } from "../../data/ui/breadcrumbs";
import { BreadcrumbTrail } from "./parts/BreadcrumbTrail";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";

export default function BreadcrumbScreen() {
  return (
    <CatalogGrid>
      {BREADCRUMB_CARDS.map((card) => (
        <CatalogSection key={card.title} title={card.title}>
          {card.examples.map((example, index) => (
            <BreadcrumbTrail key={index} variant={card.variant} {...example} />
          ))}
        </CatalogSection>
      ))}
    </CatalogGrid>
  );
}
