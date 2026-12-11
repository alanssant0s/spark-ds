import {
  PAGINATION_LEFT_COLUMN,
  PAGINATION_PAGES,
  PAGINATION_PAGES_LONG,
  PAGINATION_RIGHT_COLUMN,
  type PaginationCardConfig,
} from "@/data/ui2/pagination";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import { PaginationStrip } from "./parts/PaginationStrip";
import { UiCard } from "./parts/UiCard";

function PaginationCard({ title, strips }: PaginationCardConfig) {
  return (
    <UiCard title={title} bodyClassName="flex flex-col gap-4">
      {strips.map(({ id, long, ...strip }) => (
        <PaginationStrip key={id} {...strip} pages={long ? PAGINATION_PAGES_LONG : PAGINATION_PAGES} />
      ))}
    </UiCard>
  );
}

export default function PaginationScreen() {
  return (
    <CardGrid columns={2}>
      <CardColumn>
        {PAGINATION_LEFT_COLUMN.map((card) => (
          <PaginationCard key={card.title} {...card} />
        ))}
      </CardColumn>
      <CardColumn>
        {PAGINATION_RIGHT_COLUMN.map((card) => (
          <PaginationCard key={card.title} {...card} />
        ))}
      </CardColumn>
    </CardGrid>
  );
}
