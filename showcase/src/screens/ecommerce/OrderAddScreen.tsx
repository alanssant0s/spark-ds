import { useState, type FormEvent } from "react";
import { Card, Select, TextField } from "@ds";
import { ORDER_FORM_ORDER_STATUSES, ORDER_FORM_PAYMENT_METHODS, ORDER_FORM_PAYMENT_STATUSES, ORDER_FORM_PRODUCTS } from "@/data/ecommerce/orders";
import { optionsFrom } from "./parts/ListCard";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { ToneButton } from "./parts/ToneButton";

const ORDER_DATE_FORMAT = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" });

const PRODUCT_OPTIONS = optionsFrom(ORDER_FORM_PRODUCTS);
const PAYMENT_STATUS_OPTIONS = optionsFrom(ORDER_FORM_PAYMENT_STATUSES);
const ORDER_STATUS_OPTIONS = optionsFrom(ORDER_FORM_ORDER_STATUSES);
const PAYMENT_METHOD_OPTIONS = optionsFrom(ORDER_FORM_PAYMENT_METHODS);

/** Formulário "Add/Edit Order": identificação, cliente, produto e pagamento. */
export default function OrderAddScreen() {
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <Card title="Create Order">
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
        <TextField label="Order ID" placeholder="#WB20100" disabled />
        <TextField label="Order Date" defaultValue={ORDER_DATE_FORMAT.format(new Date())} />
        <TextField label="Customer Name" placeholder="Denis Neri" />
        <TextField label="Customer Email" type="email" placeholder="denis.neri@shopmail.com" />
        <Select label="Product Name" placeholder="Select Product" options={PRODUCT_OPTIONS} />
        <TextField label="Quantity" type="number" defaultValue="1" min={1} />
        <TextField label="Amount ($)" placeholder="129.45" />
        <Select label="Payment Status" defaultValue="Paid" options={PAYMENT_STATUS_OPTIONS} />
        <Select label="Order Status" defaultValue="Ordered" options={ORDER_STATUS_OPTIONS} />
        <Select label="Payment Method" defaultValue="Visa" options={PAYMENT_METHOD_OPTIONS} />
        <TextField label="Card Last 4 Digits" placeholder="7832" maxLength={4} />
        <div className="flex items-center justify-center gap-3 md:col-span-2">
          <ToneButton type="button" tone="light" onClick={() => goTo(ECOMMERCE_ROUTES.orders)}>Cancel</ToneButton>
          <ToneButton type="submit" tone="primary">Save Order</ToneButton>
        </div>
        {submitted ? <p role="status" className="text-center text-ds-caption text-ds-success md:col-span-2">Order saved.</p> : null}
      </form>
    </Card>
  );
}
