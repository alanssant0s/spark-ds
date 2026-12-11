import { REVIEWS } from "@/data/ecommerce/reviews";
import { REVIEW_STATUS_FILTERS } from "@/data/ecommerce/reviews";
import { ActionMenu, ExportMenu } from "./parts/ActionMenu";
import { ListCard } from "./parts/ListCard";
import { RatingSummary } from "./parts/RatingSummary";
import { reviewColumns } from "./parts/reviewColumns";

const columns = reviewColumns({ withProduct: true });

export default function ReviewsScreen() {
  return (
    <ListCard
      header={<RatingSummary withTrend />}
      columns={columns}
      rows={REVIEWS}
      rowKey={(row) => row.id}
      noun="reviews"
      pageSize={5}
      searchPlaceholder="Search reviews..."
      searchText={(row) => `${row.product} ${row.reviewer.name} ${row.title} ${row.quote}`}
      filtersEnd={
        <>
          <ExportMenu />
          <ActionMenu label="View All" items={REVIEW_STATUS_FILTERS} />
        </>
      }
    />
  );
}
