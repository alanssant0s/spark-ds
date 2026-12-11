import { Icon } from "@/components/Icon";
import { PRODUCT_FORM } from "@/data/ecommerce/products";

const TOOLBAR_ICONS = [
  { name: "tabler:bold", label: "Bold" },
  { name: "tabler:italic", label: "Italic" },
  { name: "tabler:underline", label: "Underline" },
  { name: "tabler:strikethrough", label: "Strikethrough" },
  { name: "tabler:blockquote", label: "Quote" },
  { name: "tabler:code", label: "Code" },
  { name: "tabler:list", label: "List" },
  { name: "tabler:link", label: "Link" },
  { name: "tabler:photo", label: "Image" },
] as const;

/** Editor de texto simplificado: barra de ícones e área editável (sem equivalente no DS). */
export function RichTextMock({ label }: { label: string }) {
  return (
    <div className="overflow-hidden rounded-sm border border-ds-hairline">
      <div role="toolbar" aria-label="Formatting" className="flex gap-1 border-b border-ds-hairline p-2">
        {TOOLBAR_ICONS.map((item) => (
          <button key={item.label} type="button" aria-label={item.label} className="inline-flex size-6 items-center justify-center rounded-ds-xs text-ds-ink-muted-80 hover:bg-ds-canvas-parchment">
            <Icon name={item.name} className="size-4" />
          </button>
        ))}
      </div>
      <div contentEditable suppressContentEditableWarning role="textbox" aria-multiline aria-label={label} className="h-48 overflow-y-auto px-[15px] py-3 text-[13px] leading-normal text-ds-ink outline-none">
        <p>
          {`${PRODUCT_FORM.descriptionIntro} `}
          <strong className="font-semibold">
            <em>{PRODUCT_FORM.descriptionEmphasis}</em>
          </strong>
          {PRODUCT_FORM.descriptionRest}
        </p>
        <p>{PRODUCT_FORM.descriptionBody}</p>
        <ul className="m-0 list-inside list-disc ps-5">
          {PRODUCT_FORM.descriptionBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
