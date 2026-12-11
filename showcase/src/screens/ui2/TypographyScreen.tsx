import {
  ALIGNMENT_QUOTES,
  BLOCKQUOTES,
  DISPLAY_SIZES,
  INLINE_BULLET_ITEMS,
  INLINE_LIST_ITEMS,
  NAMING_SOURCE_QUOTE,
  ORDERED_ITEMS,
  UNORDERED_ITEMS,
  UNSTYLED_ITEMS,
} from "@/data/ui2/typography";
import { CardGrid } from "./parts/CardGrid";
import { Code } from "./parts/Code";
import { BODY, InlineLine, MUTED, NestedList, Quote } from "./parts/TypographyParts";
import { UiCard } from "./parts/UiCard";

/** Cada cartão ocupa 2 das 6 colunas (xl), exceto "Display Headings" (6) e "Blockquotes" (4). */
const SPAN_2 = "xl:col-span-2";

export default function TypographyScreen() {
  return (
    <CardGrid columns={6}>
      <UiCard title="Display Headings" className="xl:col-span-6" bodyClassName="grid grid-cols-2 [&>*:not(:last-child)]:mb-3">
        {DISPLAY_SIZES.map(({ label, className }) => (
          <h1 key={label} className={`mt-0 font-ds-secondary font-medium leading-normal text-ds-ink ${className}`}>
            {label}
          </h1>
        ))}
      </UiCard>

      <UiCard title="Inline Text Elements" className={SPAN_2} bodyClassName="flex flex-col gap-4">
        <p className={MUTED}>Styling for common inline HTML5 elements.</p>
        <p className="font-ds-text text-lg font-light text-ds-ink">Your title goes here</p>
        <InlineLine>
          You can use the mark tag to <mark className="bg-ds-warning/15 p-1 text-black">highlight</mark> ext.
        </InlineLine>
        <InlineLine>
          <del>This line of text is meant to be treated as deleted text.</del>
        </InlineLine>
        <InlineLine>
          <s>This line of text is meant to be treated as no longer accurate.</s>
        </InlineLine>
        <InlineLine>
          <ins>This line of text is meant to be treated as an addition to thedocument.</ins>
        </InlineLine>
        <InlineLine>
          <u>This line of text will render as underlined</u>
        </InlineLine>
        <InlineLine>
          <small className="text-[85%]">This line of text is meant to be treated as fine print.</small>
        </InlineLine>
        <InlineLine>
          <strong className="font-semibold">This line rendered as bold text.</strong>
        </InlineLine>
        <InlineLine>
          <em>This line rendered as italicized text.</em>
        </InlineLine>
        <InlineLine>
          Nulla <abbr title="attribute">attr</abbr> vitae elit libero, a pharetra augue.
        </InlineLine>
      </UiCard>

      <UiCard
        title="Unordered"
        description="A list of items in which the order does not explicitly matter."
        className={SPAN_2}
      >
        <NestedList as="ul" items={UNORDERED_ITEMS} />
      </UiCard>

      <UiCard title="Ordered" description="A list of items in which the order does explicitly matter." className={SPAN_2}>
        <NestedList as="ol" items={ORDERED_ITEMS} />
      </UiCard>

      <UiCard
        title="Unstyled"
        description={
          <>
            <strong className="font-semibold">This only applies to immediate children list items</strong> , meaning you will need to add the
            class for any nested lists as well.
          </>
        }
        className={SPAN_2}
      >
        <ul className={`mb-4 list-none ${BODY}`}>
          {UNSTYLED_ITEMS.map(({ text, children }) => (
            <li key={text}>
              {text}
              {children ? (
                <ul className="list-inside list-disc">
                  {children.map((child) => (
                    <li key={child}>{child}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <h5 className="mb-2 font-ds-secondary text-ds-body font-medium text-ds-ink">Inline List</h5>
        <p className={`mb-2 ${MUTED}`}>
          Display list items horizontally using <Code>display: inline-block;</Code> and appropriate spacing.
        </p>
        <ul className={`flex items-center gap-4 ${BODY}`}>
          {INLINE_LIST_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </UiCard>

      <UiCard
        title="Alignment"
        description="Use text utilities as needed to change the alignment of your blockquote."
        className={SPAN_2}
      >
        {ALIGNMENT_QUOTES.map((quote) => (
          <Quote key={quote.source} {...quote} className="mb-5 last:mb-0" />
        ))}
      </UiCard>

      <UiCard
        title="Inline"
        description="Remove a list's bullets and apply some light margin with a combination of two classes, .list-inline and .list-inline-item."
        className={SPAN_2}
      >
        <ul className={`list-inside ${BODY}`}>
          {INLINE_BULLET_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </UiCard>

      <UiCard
        title="Naming a Source"
        description="A well-known quote, contained in a blockquote element."
        className={SPAN_2}
      >
        <Quote {...NAMING_SOURCE_QUOTE} />
      </UiCard>

      <UiCard title="Blockquotes" className="xl:col-span-4">
        {BLOCKQUOTES.map((quote, index) => (
          <div key={quote.source}>
            {index === 1 ? (
              <p className={`mb-4 ${MUTED}`}>Use text utilities as needed to change the alignment of your blockquote.</p>
            ) : null}
            <Quote {...quote} citeItalic className="mb-5" />
          </div>
        ))}
      </UiCard>
    </CardGrid>
  );
}
