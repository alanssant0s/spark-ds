import type { TableColumn } from "@ds";
import { SELLERS, type SellerRow } from "@/data/ecommerce/sellers";
import { formatInteger } from "./lib/format";
import { FlagBadge, ProductCell } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { RatingStars } from "./parts/RatingStars";
import { ReportSparkline } from "./parts/ReportSparkline";
import { sellerImageSrc } from "@/data/ecommerce/images";

const TOP_THRESHOLD = 20000;
const TOP_BALANCE_K = 150;
const RATING_TOP = 4;
const RATING_LOW = 3;

const filters: ListFilter<SellerRow>[] = [
  {
    id: "orders",
    placeholder: "Orders", width: "w-38.25",
    icon: "tabler:shopping-cart",
    options: optionsFrom(["Top Orders", "Low Orders", "No Orders"]),
    test: (row, value) => (value === "Top Orders" ? row.orders >= TOP_THRESHOLD : value === "Low Orders" ? row.orders > 0 && row.orders < TOP_THRESHOLD : row.orders === 0),
  },
  {
    id: "revenue",
    placeholder: "Revenue", width: "w-41",
    icon: "tabler:currency-dollar",
    options: optionsFrom(["Top Revenue", "Low Revenue", "No Revenue"]),
    test: (row, value) => (value === "Top Revenue" ? row.balanceThousands >= TOP_BALANCE_K : value === "Low Revenue" ? row.balanceThousands > 0 && row.balanceThousands < TOP_BALANCE_K : row.balanceThousands === 0),
  },
  {
    id: "ratings",
    placeholder: "Ratings", width: "w-37.25",
    icon: "tabler:star",
    options: optionsFrom(["Top Rated", "Low Rated", "No Ratings"]),
    test: (row, value) => (value === "Top Rated" ? row.rating >= RATING_TOP : value === "Low Rated" ? row.rating < RATING_LOW : row.rating === 0),
  },
];

const columns: TableColumn<SellerRow>[] = [
  { key: "seller", header: "Seller", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={sellerImageSrc(row.name)} caption={`Since ${row.since}`} round /> },
  { key: "products", header: "Products", sortable: true, sortValue: (row) => row.products, render: (row) => formatInteger(row.products) },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => formatInteger(row.orders) },
  {
    key: "rating",
    header: "Rating",
    sortable: true,
    sortValue: (row) => row.rating,
    className: "whitespace-nowrap",
    render: (row) => <RatingStars layout="row" value={row.rating} count={`(${row.rating})`} />,
  },
  { key: "location", header: "Location", render: (row) => <FlagBadge countryCode={row.countryCode} /> },
  { key: "balance", header: "Balance", sortable: true, sortValue: (row) => row.balanceThousands, render: (row) => `$${row.balanceThousands}k` },
  { key: "rank", header: "Rank", sortable: true, sortValue: (row) => row.rank, render: (row) => row.rank },
  { key: "report", header: "Report", render: (row) => <ReportSparkline seed={row.id} kind={row.reportKind} /> },
];

export default function SellersScreen() {
  return (
    <ListCard
      columns={columns}
      rows={SELLERS}
      rowKey={(row) => row.id}
      noun="sellers"
      pageSize={8}
      pageSizeOptions={[5, 8, 10, 15, 20]}
      searchPlaceholder="Search seller..."
      searchText={(row) => row.name}
      filters={filters}
    />
  );
}
