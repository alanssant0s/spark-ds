import { LINK_CARDS } from "../../data/ui/links";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";
import { ToneLink } from "./parts/ToneLink";

export default function LinksScreen() {
  return (
    <CatalogGrid>
      {LINK_CARDS.map((card) => (
        <CatalogSection key={card.title} title={card.title} description={card.description}>
          <div className="flex flex-col items-start gap-4">
            {card.links.map((link) => (
              <ToneLink key={link.label} {...link} />
            ))}
          </div>
        </CatalogSection>
      ))}
    </CatalogGrid>
  );
}
