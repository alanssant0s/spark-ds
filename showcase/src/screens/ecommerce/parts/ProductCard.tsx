import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { GridProduct } from "@/data/ecommerce/products";
import { formatUsd } from "../lib/format";
import { ECOMMERCE_ROUTES, goTo } from "../lib/navigate";
import { RatingStars } from "./RatingStars";
import { ToneButton } from "./ToneButton";
import { TONE_SOLID, TONE_TEXT } from "./tones";
import { productImageSrc } from "@/data/ecommerce/images";
import { Thumb } from "./Thumb";

/** Cartão de produto do grid: etiqueta de desconto, imagem, título, nota e preços com botão de compra. */
export function ProductCard({ product }: { product: GridProduct }) {
  return (
    <Card flush className="relative h-full" bodyClassName="flex flex-col px-5 pt-5 pb-0">
      {product.discountPercent !== null ? (
        <span className={`absolute top-5 left-5 z-10 rounded-ds-sm px-[11.2px] py-0.5 font-ds-text text-sm font-semibold ${TONE_SOLID[product.discountTone]}`}>
          {product.discountPercent}% OFF
        </span>
      ) : null}
      <div className="p-5">
        <Thumb src={productImageSrc("products-grid", product.name)} name={product.name} className="mx-auto h-auto w-full max-w-full rounded-none" iconClassName="size-8" />
      </div>
      <h6 className="mb-2.5 font-ds-secondary text-sm font-medium text-ds-ink">
        <a
          href={`#${ECOMMERCE_ROUTES.productDetails}`}
          className="transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          {product.name}
        </a>
      </h6>
      <RatingStars layout="flex" value={product.rating} count={`(${product.reviews})`} className="mb-2" />
      <div className="mt-auto flex items-center justify-between px-0 py-3.75">
        <h4 className={`flex items-center gap-3 font-ds-secondary text-sm font-medium ${TONE_TEXT[product.priceTone]}`}>
          <span className="text-ds-ink-muted-48 line-through">{formatUsd(product.originalPrice)}</span>
          {formatUsd(product.price)}
        </h4>
        <ToneButton aria-label={`Add ${product.name} to cart`} className="size-7.75 px-0!" onClick={() => goTo(ECOMMERCE_ROUTES.cart)}>
          <Icon name="tabler:basket" className="size-4" />
        </ToneButton>
      </div>
    </Card>
  );
}
