import { useId, useState, type ReactNode } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

type CollapsibleCardProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

/** Cartão com botão redondo de recolher (`data-action="card-toggle"` no Paces). */
export function CollapsibleCard({ title, children, defaultOpen = true }: CollapsibleCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  return (
    <Card
      title={title}
      actions={
        <button
          type="button"
          aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((value) => !value)}
          className="flex size-6 cursor-pointer items-center justify-center rounded-ds-full bg-ds-surface-pearl text-ds-ink hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon
            name="tabler:chevron-up"
            className={cn("transition-transform", !open && "rotate-180")}
          />
        </button>
      }
      bodyClassName={open ? undefined : "hidden"}
    >
      <div id={bodyId}>{children}</div>
    </Card>
  );
}
