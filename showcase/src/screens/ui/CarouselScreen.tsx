import { CAROUSEL_CARDS } from "../../data/ui/carousel";
import { Carousel } from "./parts/Carousel";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";

export default function CarouselScreen() {
  return (
    <CatalogGrid>
      {CAROUSEL_CARDS.map(({ title, ...carousel }) => (
        <CatalogSection key={title} title={title}>
          <Carousel {...carousel} />
        </CatalogSection>
      ))}
    </CatalogGrid>
  );
}
