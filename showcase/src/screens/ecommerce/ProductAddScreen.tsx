import { Card, Select, TextField } from "@ds";
import { PRODUCT_FORM } from "@/data/ecommerce/products";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { FileDropzone } from "./parts/FileDropzone";
import { FormRow, ICON_CONTROL_PADDING } from "./parts/FormRow";
import { optionsFrom } from "./parts/ListCard";
import { RichTextMock } from "./parts/RichTextMock";
import { ToneButton } from "./parts/ToneButton";

/** Campo de texto com rótulo próprio e ícone opcional. */
function TextRow({ id, label, placeholder, icon, required, optional }: { id: string; label: string; placeholder: string; icon?: string; required?: boolean; optional?: boolean }) {
  return (
    <FormRow id={id} label={label} icon={icon} required={required} optional={optional}>
      <TextField id={id} placeholder={placeholder} controlClassName={icon ? ICON_CONTROL_PADDING : undefined} />
    </FormRow>
  );
}

/** Select com rótulo próprio e ícone à esquerda. */
function SelectRow({ id, label, placeholder, icon, options, required, optional }: { id: string; label: string; placeholder: string; icon: string; options: readonly string[]; required?: boolean; optional?: boolean }) {
  return (
    <FormRow id={id} label={label} icon={icon} required={required} optional={optional}>
      <Select id={id} placeholder={placeholder} options={optionsFrom([...options])} controlClassName={ICON_CONTROL_PADDING} />
    </FormRow>
  );
}

function InformationCard() {
  return (
    <Card title="Product Information" description="To add a new product, please provide the necessary details in the fields below.">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <TextRow id="productName" label="Product Name" required placeholder="Enter product name" />
        </div>
        <TextRow id="skuId" label="SKU" required placeholder={PRODUCT_FORM.skuPlaceholder} />
        <TextRow id="stockNumber" label="Stock" required placeholder={PRODUCT_FORM.stockPlaceholder} />
        <div className="flex flex-col gap-2 md:col-span-2">
          <span className="font-ds-text text-sm leading-normal font-semibold text-ds-ink">
            Product Description
            <span className="text-ds-ink-muted-48"> (Optional)</span>
          </span>
          <RichTextMock label="Product Description" />
        </div>
      </div>
    </Card>
  );
}

function PricingCard() {
  return (
    <Card title="Pricing" description="Set the base price and applicable discount for the product using the options below.">
      <div className="flex flex-col gap-5">
        <TextRow id="basePrice" label="Base Price" required icon="tabler:currency-dollar" placeholder="Enter base price (e.g., 199.99)" />
        <SelectRow id="discount" label="Discount Type" optional icon="tabler:discount" placeholder="Choose Discount" options={PRODUCT_FORM.discountTypes} />
        <TextRow id="discountValue" label="Discount Value" optional icon="tabler:tag" placeholder="Enter discount amount or percentage" />
      </div>
    </Card>
  );
}

function OrganizeCard() {
  return (
    <Card title="Organize" description="Organize your product by selecting the appropriate brand, category, sub-category, status, and tags.">
      <div className="flex flex-col gap-5">
        <TextRow id="brand" label="Brand" icon="tabler:stack-2" placeholder="Enter brand name" />
        <SelectRow id="category" label="Category" required icon="tabler:category" placeholder="Choose Category" options={PRODUCT_FORM.categories} />
        <SelectRow id="subCategory" label="Sub Category" required icon="tabler:list-check" placeholder="Choose Sub Category" options={PRODUCT_FORM.subCategories} />
        <SelectRow id="statusOne" label="Status" required icon="tabler:wand" placeholder="Choose Status" options={PRODUCT_FORM.statuses} />
        <TextRow id="tags" label="Tags" icon="tabler:tag" placeholder="Enter tags separated by commas" />
      </div>
    </Card>
  );
}

export default function ProductAddScreen() {
  const back = () => goTo(ECOMMERCE_ROUTES.products);
  return (
    <>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <InformationCard />
          <Card title="Product Image" description="To upload a product image, please use the option below to select and upload the relevant file.">
            <FileDropzone />
          </Card>
        </div>
        <div className="flex flex-col gap-5">
          <PricingCard />
          <OrganizeCard />
        </div>
      </div>
      <div className="mt-7.5 mb-2.5 flex justify-center gap-2.5">
        <ToneButton tone="danger" onClick={back}>Discard</ToneButton>
        <ToneButton tone="secondary" onClick={back}>Save as Draft</ToneButton>
        <ToneButton tone="success" onClick={back}>Publish</ToneButton>
      </div>
    </>
  );
}
