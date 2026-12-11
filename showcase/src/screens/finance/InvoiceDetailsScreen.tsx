import { BrandLockup } from "@ds";
import { INVOICE_DETAIL, type InvoiceParty } from "@/data/finance/invoice-detail";
import { formatDate, formatMoney } from "./parts/format";
import { QrPlaceholder, SignaturePlaceholder } from "./parts/InvoiceArt";
import { InvoicePageLayout } from "./parts/InvoicePageLayout";
import { InvoiceLinesTable, InvoiceTotalsTable, type InvoiceTotalRow } from "./parts/InvoiceTables";
import { goToScreen } from "./parts/navigation";
import { STRONG_INK_CLASS } from "./parts/cells";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const PERCENT_BASE = 100;
const DATE_TEMPLATE = "dd MMM yyyy";
const CREATE_SCREEN = "apps-invoice-create";
const LOGO_SIZE = 26;

type PartyBlockProps = { label: string; party: InvoiceParty; dateLabel: string; date: string };

/** Bloco From/To: rótulo 11px em Google Sans, nome, endereço, telefone e a data logo abaixo. */
function PartyBlock({ label, party, dateLabel, date }: PartyBlockProps) {
  return (
    <div>
      <h6 className="mb-2.5 text-[11px] leading-normal text-ds-ink-muted-48 uppercase">{label}</h6>
      <p className="mb-1.25 font-semibold">{party.name}</p>
      <p className="mb-1.25 text-ds-ink-muted-48">
        {party.addressLines.map((line, index) => (
          <span key={line}>
            {index > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </p>
      <p className="text-ds-ink-muted-48">{`Phone: ${party.phone}`}</p>
      <div className="mt-7.5">
        <h6 className="mb-2 text-[11px] leading-normal text-ds-ink-muted-48 uppercase">{dateLabel}</h6>
        <p className="font-medium">{formatDate(date, DATE_TEMPLATE)}</p>
      </div>
    </div>
  );
}

export default function InvoiceDetailsScreen() {
  const invoice = INVOICE_DETAIL;
  const subtotal = invoice.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const discount = (subtotal * invoice.discountPercent) / PERCENT_BASE;
  const total = subtotal - discount + invoice.taxAmount;
  const totals: InvoiceTotalRow[] = [
    { label: "Subtotal", value: formatMoney(subtotal) },
    { label: "Shipping", value: invoice.shippingLabel },
    { label: `Discount (${invoice.discountPercent}%)`, value: `- ${formatMoney(discount)}`, danger: true },
    { label: `Tax (${invoice.taxPercent}%)`, value: formatMoney(invoice.taxAmount) },
    { label: "Total", value: formatMoney(total), last: true },
  ];

  const sheet = (
    <div className="font-ds-text text-ds-caption">
      <div className="mb-5 flex items-center justify-between border-b border-ds-hairline pb-5">
        <BrandLockup size={LOGO_SIZE} />
        <div className="text-right">
          <ToneBadge tone="warning" variant="block" className="mb-2.5">
            {invoice.status}
          </ToneBadge>
          <h4 className={`m-0 text-lg leading-normal font-bold ${STRONG_INK_CLASS}`}>{`Invoice #${invoice.number}`}</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        <PartyBlock label="From" party={invoice.from} dateLabel="Invoice Date" date={invoice.issuedOn} />
        <PartyBlock label="To" party={invoice.to} dateLabel="Due Date" date={invoice.dueOn} />
        <div className="flex justify-end">
          <QrPlaceholder className="size-20" />
        </div>
      </div>

      <div className="mt-7.5 mb-4">
        <InvoiceLinesTable lines={invoice.lines} />
      </div>

      <div className="mb-4 flex justify-end">
        <InvoiceTotalsTable rows={totals} />
      </div>

      <div className="mt-3 rounded-ds-xs bg-ds-surface-pearl/50 px-6 py-3 lg:mt-7.5">
        <p className="m-0 text-ds-ink-muted-48">
          <strong className="font-semibold">Note:</strong> {invoice.noteIntro}{" "}
          <a href={`mailto:${invoice.noteEmail}`} className="font-medium text-ds-primary">
            {invoice.noteEmail}
          </a>{" "}
          .
        </p>
      </div>

      <div className="mt-7.5">
        <p className="mb-5 font-semibold">{invoice.thanks}</p>
        <SignaturePlaceholder className="h-10.5 w-44" />
        <p className="mb-4 text-[11px] leading-normal text-ds-ink-muted-48 italic">Authorized Signature</p>
      </div>
    </div>
  );

  const actions = (
    <>
      <ToneButton tone="light" icon="tabler:pencil" fullWidth onClick={() => goToScreen(CREATE_SCREEN)}>
        Edit
      </ToneButton>
      <ToneButton tone="primary" icon="tabler:printer" fullWidth onClick={() => window.print()}>
        Print
      </ToneButton>
      <ToneButton tone="info" icon="tabler:download" fullWidth onClick={() => window.print()}>
        Download
      </ToneButton>
      <ToneButton tone="danger" icon="tabler:send-2" size="lg" fullWidth>
        Send
      </ToneButton>
    </>
  );

  return <InvoicePageLayout sheet={sheet} actions={actions} />;
}
