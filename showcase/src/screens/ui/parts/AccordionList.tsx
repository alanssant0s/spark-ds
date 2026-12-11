import { useId, useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { AccordionCard } from "../../../data/ui/accordions";
import { RichTextView } from "./RichTextView";

export type AccordionListProps = Pick<AccordionCard, "layout" | "indicator" | "multiple" | "entries"> & {
  defaultOpenIds: readonly string[];
};

const layoutWrapperClass: Record<AccordionCard["layout"], string> = {
  divided: "divide-y divide-ds-hairline overflow-hidden rounded-ds-xs border border-ds-hairline",
  flush: "rounded-ds-xs",
  separate: "space-y-2",
};

function itemClass(layout: AccordionCard["layout"], isLast: boolean): string | undefined {
  if (layout === "separate") return "rounded-ds-xs border border-ds-hairline";
  if (layout === "flush" && !isLast) return "border-b border-ds-hairline";
  return undefined;
}

/**
 * Acordeão do Paces: item aberto com fundo cinza, indicadores chevron / mais-menos / nenhum
 * e três layouts (dividido, flush, itens separados). O `Accordion` do DS não cobre esses estilos.
 */
export function AccordionList({ layout, indicator, multiple, entries, defaultOpenIds }: AccordionListProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<readonly string[]>(defaultOpenIds);

  const toggle = (id: string) =>
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((value) => value !== id);
      return multiple ? [...current, id] : [id];
    });

  return (
    <div className={layoutWrapperClass[layout]}>
      {entries.map((entry, index) => {
        const open = openIds.includes(entry.id);
        const panelId = `${baseId}-${entry.id}`;
        const isLast = index === entries.length - 1;
        return (
          <div key={entry.id} className={itemClass(layout, isLast)}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(entry.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between px-5 py-4 text-start font-semibold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus",
                  open && "bg-ds-canvas-parchment",
                )}
              >
                {entry.title}
                <AccordionIndicator indicator={indicator} open={open} />
              </button>
            </h3>
            {open ? (
              <div
                id={panelId}
                role="region"
                className={cn("px-5 py-4 [&_b]:font-semibold", layout !== "flush" && "border-t border-ds-hairline")}
              >
                <RichTextView value={entry.content} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function AccordionIndicator({ indicator, open }: { indicator: AccordionCard["indicator"]; open: boolean }) {
  if (indicator === "none") return null;
  if (indicator === "plus-minus") return <Icon name={open ? "tabler:minus" : "tabler:plus"} className="text-base" />;
  return <Icon name="tabler:chevron-down" className={cn("text-base transition-transform", open && "rotate-180")} />;
}
