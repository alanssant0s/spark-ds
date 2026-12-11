import { Card } from "@ds";
import {
  HANDLE_PROJECT,
  ICON_GROUPS,
  LABELED_GROUPS,
  NESTED_PHASES,
} from "@/data/plugins/sortable";
import { InlineCode } from "./parts/CodeBlock";
import { SortableList, type SortableVariant } from "./parts/SortableList";

type SortableCardSpec = {
  title: string;
  hint: string;
  code: string;
  variant: SortableVariant;
  nodes: typeof NESTED_PHASES;
};

const ICON_HINT = "class to set a nested list with sortable items where icons are given within.";

const CARDS: SortableCardSpec[] = [
  {
    title: "Sortables List",
    hint: "classes on the element to enable drag-and-drop sorting of hierarchical task items.",
    code: "nested-sortable",
    variant: "plain",
    nodes: NESTED_PHASES,
  },
  {
    title: "Sortables List with Handle",
    hint: "class to class to set a nested list with sortable items.",
    code: "nested-sortable-handle",
    variant: "handle",
    nodes: HANDLE_PROJECT,
  },
  { title: "Sortable with Icons", hint: ICON_HINT, code: "nested-sortable", variant: "groups", nodes: ICON_GROUPS },
  {
    title: "Sortable with Icons with Labels",
    hint: ICON_HINT,
    code: "nested-sortable",
    variant: "groups",
    nodes: LABELED_GROUPS,
  },
];

export default function SortableScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {CARDS.map((card) => (
        <Card key={card.title} title={card.title}>
          <p className="mb-4 text-ds-ink-muted-48">
            Use <InlineCode>{card.code}</InlineCode> {card.hint}
          </p>
          <SortableList initialNodes={card.nodes} variant={card.variant} />
        </Card>
      ))}
    </div>
  );
}
