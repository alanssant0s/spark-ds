import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useClickOutside } from "../../lib/useClickOutside";

export type PopoverPlacement = "top" | "bottom" | "left" | "right";

export type PopoverProps = {
  /** Elemento que abre o popover (recebe `aria-expanded`). */
  trigger: (props: { onClick: () => void; "aria-expanded": boolean; "aria-controls": string }) => ReactNode;
  title?: ReactNode;
  children: ReactNode;
  placement?: PopoverPlacement;
  className?: string;
};

const PLACEMENT_CLASS: Record<PopoverPlacement, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

/** Popover por clique, fecha ao clicar fora ou com Escape. */
export function Popover({ trigger, title, children, placement = "bottom", className }: PopoverProps) {
  const id = useId();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [open, setOpen] = useState(false);

  useClickOutside(open, () => setOpen(false), rootRef);

  return (
    <span
      ref={rootRef}
      className="relative inline-flex"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      {trigger({ onClick: () => setOpen((value) => !value), "aria-expanded": open, "aria-controls": id })}
      {open ? (
        <div
          id={id}
          role="dialog"
          className={cn(
            "absolute z-40 w-64 rounded-ds-md border border-ds-hairline bg-ds-canvas shadow-[var(--shadow-ds-product)]",
            PLACEMENT_CLASS[placement],
            className,
          )}
        >
          {title ? (
            <div className="border-b border-ds-hairline px-3 py-2 font-ds-text text-ds-body font-semibold text-ds-ink">
              {title}
            </div>
          ) : null}
          <div className="px-3 py-2 font-ds-text text-ds-caption text-ds-ink-muted-80">{children}</div>
        </div>
      ) : null}
    </span>
  );
}
