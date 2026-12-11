import { PAYMENT_BRAND_LABEL, type PaymentBrand, type PaymentMethod } from "@/data/finance/payment";

const VIEW_W = 32;
const VIEW_H = 22;
const CORNER = 3;
const LOGO_FONT = 8;

/** Logos vetoriais simplificados com tokens (o Spark usa SVGs externos de cada bandeira). */
function BrandShape({ brand }: { brand: PaymentBrand }) {
  switch (brand) {
    case "visa":
      return (
        <>
          <rect width={VIEW_W} height={VIEW_H} rx={CORNER} className="fill-ds-primary" />
          <text x="16" y="14.5" textAnchor="middle" fontSize={LOGO_FONT} fontStyle="italic" fontWeight="700" className="fill-ds-on-primary">
            VISA
          </text>
        </>
      );
    case "mastercard":
      return (
        <>
          <rect width={VIEW_W} height={VIEW_H} rx={CORNER} className="fill-ds-primary" />
          <circle cx="12.5" cy="11" r="6" className="fill-ds-danger" />
          <circle cx="19.5" cy="11" r="6" className="fill-ds-warning" fillOpacity="0.9" />
        </>
      );
    case "amex":
      return (
        <>
          <rect width={VIEW_W} height={VIEW_H} rx={CORNER} className="fill-ds-info" />
          <text x="16" y="14" textAnchor="middle" fontSize={LOGO_FONT - 1} fontWeight="700" className="fill-ds-on-primary">
            AMEX
          </text>
        </>
      );
    case "discover":
      return (
        <>
          <rect width={VIEW_W} height={VIEW_H} rx={CORNER} className="fill-ds-surface-pearl stroke-ds-hairline" />
          <text x="3.5" y="13.5" fontSize={LOGO_FONT - 2} fontWeight="700" className="fill-ds-ink">
            DISC
          </text>
          <circle cx="24.5" cy="11" r="3.6" className="fill-ds-warning" />
        </>
      );
    case "paypal":
      return (
        <>
          <text x="9" y="17" fontSize="17" fontStyle="italic" fontWeight="800" className="fill-ds-info">
            P
          </text>
          <text x="13" y="15" fontSize="17" fontStyle="italic" fontWeight="800" className="fill-ds-primary">
            P
          </text>
        </>
      );
    case "bank":
      return (
        <>
          <rect width={VIEW_W} height={VIEW_H} rx={CORNER} className="fill-ds-success" />
          <circle cx="16" cy="11" r="5" className="fill-none stroke-ds-on-primary" strokeWidth="1.6" />
        </>
      );
  }
}

export function PaymentBrandIcon({ brand, className }: { brand: PaymentBrand; className?: string }) {
  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className={className ?? "h-5 w-7 shrink-0"} role="img" aria-label={PAYMENT_BRAND_LABEL[brand]}>
      <BrandShape brand={brand} />
    </svg>
  );
}

/** Texto do meio de pagamento: `**** 4421` para cartões, nome da bandeira nos demais. */
export function paymentLabel({ brand, last4 }: PaymentMethod): string {
  return last4 ? `**** ${last4}` : PAYMENT_BRAND_LABEL[brand];
}

/** Célula "ícone + texto" das tabelas de despesas, receitas e transações. */
export function PaymentMethodCell({ payment }: { payment: PaymentMethod }) {
  return (
    <span className="inline-flex items-center gap-3">
      <PaymentBrandIcon brand={payment.brand} />
      <span>{paymentLabel(payment)}</span>
    </span>
  );
}
