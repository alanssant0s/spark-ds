import { Card } from "@ds";
import type { ReactNode } from "react";
import { PRODUCT_DETAILS } from "@/data/ecommerce/products";
import { REVIEWS } from "@/data/ecommerce/reviews";
import { formatUsd } from "./lib/format";
import { ListCard } from "./parts/ListCard";
import { RatingStars } from "./parts/RatingStars";
import { RatingSummary } from "./parts/RatingSummary";
import { reviewColumns } from "./parts/reviewColumns";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { productSingleSrc } from "@/data/ecommerce/images";

const product = PRODUCT_DETAILS;
const reviewTableColumns = reviewColumns({ withProduct: false });

const FACTS: readonly { label: string; value: ReactNode }[] = [
  { label: "SKU:", value: product.sku },
  { label: "Category:", value: product.category },
  { label: "Stock:", value: String(product.stock) },
  { label: "Published:", value: <PublishedAt value={product.published} /> },
  { label: "Orders:", value: product.orders },
  { label: "Revenue:", value: product.revenue },
];

/** "12 Jul, 2025 09:00 AM" → data e hora em `small`. */
function PublishedAt({ value }: { value: string }) {
  const words = value.split(" ");
  return (
    <>
      {words.slice(0, -2).join(" ")} <small className="text-[85%] text-ds-ink-muted-48">{words.slice(-2).join(" ")}</small>
    </>
  );
}

function Gallery() {
  return (
    <div>
      <img src={productSingleSrc(0)} alt={product.name} className="w-full rounded-lg" />
      <div className="mt-5 flex items-center justify-center gap-4">
        {Array.from({ length: product.gallerySize }, (_, index) => (
          <img key={index} src={productSingleSrc(index)} alt={`${product.name} ${index + 1}`} className="w-12 overflow-hidden rounded border border-ds-hairline opacity-50 first:opacity-100" />
        ))}
      </div>
      <div className="my-5 flex justify-center gap-2">
        <ToneButton tone="light" icon="tabler:pencil">Edit</ToneButton>
        <ToneButton tone="danger" icon="tabler:circle-dashed-plus">Delisting</ToneButton>
      </div>
    </div>
  );
}

const MUTED_LABEL_CLASS = "mb-1.25 font-ds-secondary text-xs leading-normal font-medium uppercase text-ds-ink-muted-48";

function Info() {
  return (
    <div className="md:p-7.5">
      <div className="mb-5 flex justify-between">
        <ToneBadge tone="success" className="rounded-full! px-3 py-1.5 text-sm font-semibold">{product.stockLabel}</ToneBadge>
        <RatingStars layout="flex" value={product.rating} count={product.reviewsLabel} iconClassName="size-4 text-ds-warning" className="text-base" />
      </div>
      <h4 className="mt-5 mb-5 font-ds-secondary text-lg leading-normal font-medium text-ds-ink md:mb-7.5">{product.name}</h4>
      <div className="mb-5 grid grid-cols-2 gap-x-5 md:mb-7.5 md:grid-cols-4">
        {FACTS.map((fact, index) => (
          <div key={fact.label} className={index >= 4 ? "mt-0 md:mt-7.5" : undefined}>
            <h6 className={MUTED_LABEL_CLASS}>{fact.label}</h6>
            <p className="leading-normal font-medium text-ds-ink">{fact.value}</p>
          </div>
        ))}
      </div>
      <h3 className="mb-7.5 flex items-center gap-3 leading-normal">
        <del className="font-ds-secondary text-lg font-medium text-ds-ink-muted-48">{formatUsd(product.originalPrice)}</del>
        <span className="font-ds-secondary text-xl font-bold text-ds-danger">{formatUsd(product.price)}</span>
        <span className="font-ds-secondary text-lg font-medium text-ds-ink-muted-48">{product.discountLabel}</span>
      </h3>
      <h5 className={`mb-2.5 ${MUTED_LABEL_CLASS.replace("mb-1.25 ", "")}`}>Product Info:</h5>
      {product.intro.map((paragraph, index) => (
        <p key={paragraph} className={`leading-normal text-ds-ink ${index === 0 ? "mb-4" : "mb-5"}`}>
          {paragraph}
        </p>
      ))}
      <h6 className="mb-2 font-ds-secondary leading-normal font-medium text-ds-ink">Details :</h6>
      <ul className="mb-5 flex list-inside list-disc flex-col gap-y-1.25 ps-4 text-ds-ink">
        {product.details.map((detail) => (
          <li key={detail} className="leading-normal">
            {detail}
          </li>
        ))}
      </ul>
      <a href="#apps-ecommerce-product-details" className="text-sm font-semibold text-ds-primary">
        Read More...
      </a>
      <div className="mt-10 md:mt-15">
        <ReviewsManager />
      </div>
    </div>
  );
}

function ReviewsManager() {
  return (
    <ListCard
      header={
        <>
          <h4 className="px-5 pt-4 font-ds-secondary text-base leading-normal font-medium text-ds-ink">Manage Reviews</h4>
          <RatingSummary embedded />
        </>
      }
      columns={reviewTableColumns}
      rows={REVIEWS}
      rowKey={(row) => row.id}
      noun="reviews"
      pageSize={5}
      selectable={false}
      showPageSize={false}
    />
  );
}

export default function ProductDetailsScreen() {
  return (
    <Card>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div>
          <Gallery />
        </div>
        <div className="min-w-0 lg:col-span-2">
          <Info />
        </div>
      </div>
    </Card>
  );
}
