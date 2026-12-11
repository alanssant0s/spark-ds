import { CARD_LOGO_FILES, cardLogoSrc } from "@/data/ecommerce/images";
import type { PaymentBrand } from "@/data/ecommerce/orders";

export type PaymentMarkProps = {
  brand: PaymentBrand;
  /** Texto ao lado do logo, ex.: `xxxx 7832`. */
  label: string;
  /** Espaço entre o logo e o texto (`gap-2` nos pedidos, `gap-3` nos reembolsos). */
  className?: string;
};

const BRAND_ALT: Record<PaymentBrand, string> = Object.fromEntries(Object.keys(CARD_LOGO_FILES).map((brand) => [brand, brand])) as Record<PaymentBrand, string>;

/** Logo da bandeira (`public/images/cards/*.svg`, 28px de altura) e o número mascarado. */
export function PaymentMark({ brand, label, className = "gap-2" }: PaymentMarkProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <img src={cardLogoSrc(brand)} alt={BRAND_ALT[brand]} className="h-7" />
      {label}
    </div>
  );
}
