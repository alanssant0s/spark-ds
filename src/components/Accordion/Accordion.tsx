import { useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { SideChevronGlyph } from "../../lib/icons";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export type AccordionProps = {
  items: AccordionItem[];
  /** Permite vários painéis abertos ao mesmo tempo. */
  multiple?: boolean;
  defaultOpenIds?: string[];
  /** `flush` remove borda externa e cantos arredondados. */
  variant?: "bordered" | "flush";
  className?: string;
};

/** Acordeão com `aria-expanded` e região associada a cada botão. */
export function Accordion({
  items,
  multiple = false,
  defaultOpenIds = [],
  variant = "bordered",
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) =>
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((value) => value !== id);
      return multiple ? [...current, id] : [id];
    });

  return (
    <div
      className={cn(
        "overflow-hidden",
        variant === "bordered" && "rounded-ds-md border border-ds-hairline",
        className,
      )}
    >
      {items.map((item, index) => {
        const open = openIds.includes(item.id);
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id} className={cn(index > 0 && "border-t border-ds-hairline")}>
            <h3>
              <button
                type="button"
                disabled={item.disabled}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-3 border-0 px-4 py-3 text-left font-ds-text text-ds-body font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus",
                  open ? "bg-ds-primary-soft text-ds-primary" : "bg-ds-canvas text-ds-ink hover:bg-ds-surface-pearl",
                )}
              >
                {item.title}
                <SideChevronGlyph open={open} />
              </button>
            </h3>
            {open ? (
              <div id={panelId} role="region" className="px-4 py-3 font-ds-text text-ds-body text-ds-ink-muted-80">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
