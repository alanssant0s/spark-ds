import type { RichText } from "./richText";

export type AccordionLayout = "divided" | "flush" | "separate";
export type AccordionIndicator = "chevron" | "plus-minus" | "none";

export type AccordionEntry = {
  id: string;
  title: string;
  content: RichText;
};

export type AccordionCard = {
  title: string;
  layout: AccordionLayout;
  indicator: AccordionIndicator;
  /** `true` = vários painéis abertos ("Always Open"); `false` = abrir um fecha o outro. */
  multiple: boolean;
  entries: readonly AccordionEntry[];
};

const ORDINALS = ["first", "second", "third"] as const;

const FLUSH_TAIL: readonly string[] = [
  "",
  " Let's imagine this being filled with some actual content.",
  " Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.",
];

/** Corpo dos acordeões padrão: o primeiro vem aberto (`shown by default`). */
const defaultEntries = (titles: readonly string[]): AccordionEntry[] =>
  ORDINALS.map((ordinal, index) => ({
    id: ordinal,
    title: titles[index],
    content: [
      { bold: `This is the ${ordinal} item's accordion body.` },
      ` It is ${index === 0 ? "shown" : "hidden"} by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion body , though the transition does limit overflow.`,
    ],
  }));

const ITEM_TITLES = ["Accordion Item #1", "Accordion Item #2", "Accordion Item #3"] as const;
const ICON_ITEM_TITLES = Array.from({ length: ORDINALS.length }, () => "Accordion item with custom icons");

const flushEntries: AccordionEntry[] = ORDINALS.map((ordinal, index) => ({
  id: ordinal,
  title: ITEM_TITLES[index],
  content: [
    "Placeholder content for this accordion, which is intended to demonstrate the ",
    { code: ".accordion flush" },
    ` class. This is the ${ordinal} item's accordion body.${FLUSH_TAIL[index]}`,
  ],
}));

export const ACCORDION_CARDS: readonly AccordionCard[] = [
  { title: "Default Accordions", layout: "divided", indicator: "chevron", multiple: false, entries: defaultEntries(ITEM_TITLES) },
  { title: "Flush Accordions", layout: "flush", indicator: "chevron", multiple: false, entries: flushEntries },
  { title: "Always Open Accordions", layout: "divided", indicator: "chevron", multiple: true, entries: defaultEntries(ITEM_TITLES) },
  { title: "Accordion Without Arrow", layout: "divided", indicator: "none", multiple: false, entries: defaultEntries(ITEM_TITLES) },
  { title: "Bordered Accordions", layout: "separate", indicator: "chevron", multiple: false, entries: defaultEntries(ITEM_TITLES) },
  { title: "Custom Icon Accordion", layout: "divided", indicator: "plus-minus", multiple: false, entries: defaultEntries(ICON_ITEM_TITLES) },
];

/** O primeiro item vem aberto em todos os cartões. */
export const ACCORDION_DEFAULT_OPEN_ID = "first";
