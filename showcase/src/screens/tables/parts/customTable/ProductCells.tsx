import { Icon } from "@/components/Icon";
import type { CatalogProduct, CatalogStatus } from "@/data/tables/catalogProducts";
import { SoftBadge, type SoftBadgeTone } from "../SoftBadge";
import { formatPublishedDate, formatPublishedTime } from "./catalogFormat";

const MAX_STARS = 5;
const STAR_SLOTS: readonly number[] = Array.from({ length: MAX_STARS }, (_, index) => index);
/** Pasta das miniaturas (`public/images/products/<n>.png`), numeradas na ordem do catálogo. */
const THUMB_PATH = "images/products";

const STATUS_TONE: Readonly<Record<CatalogStatus, SoftBadgeTone>> = {
  Published: "success",
  Pending: "warning",
  "Out of Stock": "danger",
};

function thumbSource(productId: string): string {
  const sequence = productId.replace(/\D/g, "");
  return `${import.meta.env.BASE_URL}${THUMB_PATH}/${sequence}.png`;
}

/** Miniatura + nome + vendedor. */
export function ProductCell({ product }: { product: CatalogProduct }) {
  return (
    <div className="flex">
      <img src={thumbSource(product.id)} alt="" className="me-5 size-9 shrink-0 rounded-ds-xs" />
      <div className="min-w-0">
        <h5 className="mb-1.25 font-ds-secondary text-ds-body font-medium text-ds-ink hover:text-ds-primary">{product.name}</h5>
        <p className="font-ds-text text-[11px] leading-normal text-ds-ink-muted-48">{`by: ${product.seller}`}</p>
      </div>
    </div>
  );
}

export function StockCell({ stock }: { stock: number }) {
  return <h5 className="font-ds-secondary text-ds-body font-medium text-ds-ink">{stock}</h5>;
}

/** Cinco estrelas e total de avaliações. */
export function RatingCell({ stars, reviews }: { stars: number; reviews: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
      <span role="img" aria-label={`${stars} out of ${MAX_STARS} stars`} className="inline-flex text-ds-warning">
        {STAR_SLOTS.map((slot) => (
          <Icon key={slot} name={slot < stars ? "tabler:star-filled" : "tabler:star"} className="size-3.5" />
        ))}
      </span>
      <span className="font-semibold text-ds-ink">{`(${reviews})`}</span>
    </div>
  );
}

export function StatusCell({ status }: { status: CatalogStatus }) {
  return <SoftBadge tone={STATUS_TONE[status]}>{status}</SoftBadge>;
}

export function PublishedCell({ publishedAt }: { publishedAt: string }) {
  return (
    <span>
      {formatPublishedDate(publishedAt)}{" "}
      <small className="text-[11.9px] text-ds-ink-muted-48">{formatPublishedTime(publishedAt)}</small>
    </span>
  );
}
