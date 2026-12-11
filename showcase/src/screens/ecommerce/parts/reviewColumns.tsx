import type { TableColumn } from "@ds";
import type { ReviewRow } from "@/data/ecommerce/reviews";
import type { Tone } from "@/data/ecommerce/types";
import { PersonCell, ProductCell, RowActions } from "./cells";
import { RatingStars } from "./RatingStars";
import { ToneBadge } from "./ToneBadge";
import { productImageSrc } from "@/data/ecommerce/images";

const REVIEW_STATUS_TONE: Record<ReviewRow["status"], Tone> = { Published: "success", Pending: "warning" };

export type ReviewColumnOptions = {
  /** Inclui a coluna "Product" (página de reviews; fora dela só o produto aberto). */
  withProduct: boolean;
};

/** Colunas da tabela de avaliações, compartilhadas pela página Reviews e por Product Details. */
export function reviewColumns({ withProduct }: ReviewColumnOptions): TableColumn<ReviewRow>[] {
  const product: TableColumn<ReviewRow>[] = withProduct
    ? [{ key: "product", header: "Product", sortable: true, sortValue: (row) => row.product, render: (row) => <ProductCell name={row.product} image={productImageSrc("reviews", row.product)} size="size-11" /> }]
    : [];

  return [
    ...product,
    { key: "reviewer", header: "Reviewer", sortable: true, sortValue: (row) => row.reviewer.name, render: (row) => <PersonCell person={row.reviewer} /> },
    {
      key: "review",
      header: "Review",
      render: (row) => (
        <>
          <RatingStars layout="row" value={row.rating} iconClassName="size-4" />
          <h5 className="mt-2.5 mb-2 font-ds-secondary text-sm leading-normal font-medium text-ds-ink">{row.title}</h5>
          <p className="w-80 text-sm leading-normal text-ds-ink-muted-48 italic">“{row.quote}”</p>
        </>
      ),
    },
    { key: "date", header: "Date", sortable: true, sortValue: (row) => row.posted.date, render: (row) => <span className="flex items-center gap-1">{row.posted.date}<span className="block text-xs text-ds-ink-muted-48">{row.posted.time}</span></span> },
    { key: "status", header: "Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={REVIEW_STATUS_TONE[row.status]} size="sm">{row.status}</ToneBadge> },
    { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={`review by ${row.reviewer.name}`} /> },
  ];
}
