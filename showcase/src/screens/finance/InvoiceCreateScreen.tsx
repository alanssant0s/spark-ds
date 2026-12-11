import { useState, type ReactNode } from "react";
import { BrandLockup, Select, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { CURRENCY_OPTIONS, DEFAULT_PHONE_CODE, PAYMENT_METHOD_OPTIONS } from "@/data/finance/invoice-form";
import { formatDecimal } from "./parts/format";
import { AddressFields } from "./parts/AddressFields";
import { toLocalDate } from "./parts/ids";
import { InvoicePageLayout } from "./parts/InvoicePageLayout";
import { computeTotals, lineAmount, type EditableLineItem } from "./parts/invoiceMath";
import { LabeledField } from "./parts/LabeledField";
import { goToScreen } from "./parts/navigation";
import { ToneButton } from "./parts/ToneButton";

const DETAILS_SCREEN = "apps-invoice-details";
const LOGO_SIZE = 28;
const CELL_CLASS = "px-2.25 py-3";
const HEAD_CLASS = "p-2 font-ds-text text-[11px] leading-normal font-bold tracking-wider uppercase";
/** Raio de 4px do Paces no `TextArea` do DS (ver Pedidos ao DS). */
const NOTES_AREA_CLASS = "rounded-ds-xs! px-3! py-2! tracking-normal!";

const emptyItem = (id: number): EditableLineItem => ({ id, description: "", quantity: "", unitPrice: "" });

type TotalsFieldRowProps = { label: string; strong?: boolean; children: ReactNode };

/** Linha da tabela de totais: rótulo à direita e campo (`table-borderless`). */
function TotalsFieldRow({ label, strong = false, children }: TotalsFieldRowProps) {
  return (
    <tr className={strong ? "font-bold" : undefined}>
      <td className="px-2.5 py-3 text-right first:pl-4.5 last:pr-4.5">{label}</td>
      <td className="px-2.5 py-3 first:pl-4.5 last:pr-4.5">{children}</td>
    </tr>
  );
}

export default function InvoiceCreateScreen() {
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [currency, setCurrency] = useState(CURRENCY_OPTIONS[0]?.value ?? "");
  const [issuedOn, setIssuedOn] = useState(() => toLocalDate(new Date()));
  const [dueOn, setDueOn] = useState(() => toLocalDate(new Date()));
  const [paymentMethod, setPaymentMethod] = useState("");
  const [items, setItems] = useState<EditableLineItem[]>([emptyItem(1)]);
  const [nextItemId, setNextItemId] = useState(2);
  const [taxPercent, setTaxPercent] = useState("");
  const [discount, setDiscount] = useState("");
  const [notes, setNotes] = useState("");

  const totals = computeTotals(items, taxPercent, discount);

  const updateItem = (id: number, patch: Partial<EditableLineItem>) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const addItem = () => {
    setItems((current) => [...current, emptyItem(nextItemId)]);
    setNextItemId((current) => current + 1);
  };

  const removeItem = (id: number) => setItems((current) => current.filter((item) => item.id !== id));

  const sheet = (
    <div className="font-ds-text text-ds-caption">
      <div className="mb-7.5 flex flex-wrap items-center justify-between gap-4">
        <label className="flex h-15 w-65 cursor-pointer items-center justify-between rounded-ds-xs border border-ds-hairline px-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ds-primary-focus">
          <BrandLockup size={LOGO_SIZE} />
          <Icon name="tabler:cloud-upload" className="size-5 text-ds-ink-muted-48" />
          <input type="file" accept="image/*" className="sr-only" aria-label="Upload invoice logo" />
        </label>
        <div className="flex flex-wrap items-center gap-2.5">
          <LabeledField label="Invoice #" htmlFor="invoice-number" className="w-45 text-right">
            <TextField id="invoice-number" placeholder="e.g. INV-0001" value={invoiceNumber} onChange={(event) => setInvoiceNumber(event.target.value)} />
          </LabeledField>
          <LabeledField label="Currency" className="w-28.25 text-right">
            <Select aria-label="Currency" value={currency} options={CURRENCY_OPTIONS} onValueChange={setCurrency} />
          </LabeledField>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <LabeledField label="Invoice Date" htmlFor="invoice-date">
          <TextField id="invoice-date" placeholder="Select Date" value={issuedOn} onChange={(event) => setIssuedOn(event.target.value)} />
        </LabeledField>
        <LabeledField label="Due Date" htmlFor="due-date">
          <TextField id="due-date" placeholder="Select Date" value={dueOn} onChange={(event) => setDueOn(event.target.value)} />
        </LabeledField>
        <LabeledField label="Payment Method">
          <Select aria-label="Payment Method" placeholder="Select" value={paymentMethod} options={PAYMENT_METHOD_OPTIONS} onValueChange={setPaymentMethod} />
        </LabeledField>
      </div>

      <div className="mt-7.5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <AddressFields title="Billing Address" idPrefix="billing" defaultPhoneCode={DEFAULT_PHONE_CODE} />
        <AddressFields title="Shipping Address" idPrefix="shipping" defaultPhoneCode={DEFAULT_PHONE_CODE} />
      </div>

      <div className="mt-7.5">
        <table className="mb-4 w-full min-w-full border-collapse text-center align-middle">
          <thead>
            <tr className="bg-ds-surface-pearl/25">
              <th className={HEAD_CLASS}>#</th>
              <th className={`${HEAD_CLASS} text-left`}>Item Description</th>
              <th className={HEAD_CLASS}>Qty</th>
              <th className={HEAD_CLASS}>Unit Price</th>
              <th className={HEAD_CLASS}>Amount</th>
              <th className={HEAD_CLASS}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id}>
                <td className={CELL_CLASS}>{index + 1}</td>
                <td className={CELL_CLASS}>
                  <TextField
                    aria-label={`Item ${index + 1} description`}
                    placeholder="Description"
                    value={item.description}
                    onChange={(event) => updateItem(item.id, { description: event.target.value })}
                  />
                </td>
                <td className={CELL_CLASS}>
                  <TextField
                    type="number"
                    min={0}
                    aria-label={`Item ${index + 1} quantity`}
                    placeholder="1"
                    value={item.quantity}
                    onChange={(event) => updateItem(item.id, { quantity: event.target.value })}
                  />
                </td>
                <td className={CELL_CLASS}>
                  <TextField
                    type="number"
                    min={0}
                    step="0.01"
                    aria-label={`Item ${index + 1} unit price`}
                    placeholder="0.00"
                    value={item.unitPrice}
                    onChange={(event) => updateItem(item.id, { unitPrice: event.target.value })}
                  />
                </td>
                <td className={CELL_CLASS}>
                  <TextField readOnly aria-label={`Item ${index + 1} amount`} placeholder="0.00" value={lineAmount(item) ? formatDecimal(lineAmount(item)) : ""} />
                </td>
                <td className={CELL_CLASS}>
                  <ToneButton tone="danger" shape="icon" aria-label={`Remove item ${index + 1}`} className="size-7.5!" onClick={() => removeItem(item.id)}>
                    ×
                  </ToneButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <ToneButton tone="primary" icon="tabler:plus" className="mt-3" onClick={addItem}>
          Add Item
        </ToneButton>
      </div>

      <div className="mt-7.5 flex justify-end">
        <table className="w-full border-collapse md:w-1/3">
          <tbody>
            <TotalsFieldRow label="Subtotal">
              <TextField aria-label="Subtotal" placeholder="0.00" readOnly value={totals.subtotal ? formatDecimal(totals.subtotal) : ""} />
            </TotalsFieldRow>
            <TotalsFieldRow label="Tax (%)">
              <TextField type="number" min={0} step="0.01" aria-label="Tax percent" placeholder="0.00" value={taxPercent} onChange={(event) => setTaxPercent(event.target.value)} />
            </TotalsFieldRow>
            <TotalsFieldRow label="Discount">
              <TextField type="number" min={0} step="0.01" aria-label="Discount" placeholder="0.00" value={discount} onChange={(event) => setDiscount(event.target.value)} />
            </TotalsFieldRow>
            <TotalsFieldRow label="Total" strong>
              <TextField readOnly aria-label="Total" placeholder="0.00" controlClassName="font-bold!" value={totals.total ? formatDecimal(totals.total) : ""} />
            </TotalsFieldRow>
          </tbody>
        </table>
      </div>

      <LabeledField label="Additional Notes" htmlFor="invoice-note" className="mt-7.5">
        <TextArea id="invoice-note" rows={3} placeholder="e.g. Thank you for your business!" className={NOTES_AREA_CLASS} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </LabeledField>
    </div>
  );

  const actions = (
    <>
      <ToneButton tone="light" icon="tabler:eye" fullWidth onClick={() => goToScreen(DETAILS_SCREEN)}>
        Preview
      </ToneButton>
      <ToneButton tone="light" icon="tabler:download" fullWidth onClick={() => window.print()}>
        Download
      </ToneButton>
      <ToneButton tone="danger" icon="tabler:send-2" size="lg" fullWidth>
        Send
      </ToneButton>
    </>
  );

  return <InvoicePageLayout sheet={sheet} actions={actions} cardBodyClassName="p-7.5" />;
}
