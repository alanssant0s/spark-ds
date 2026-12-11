import { useId, useRef, useState } from "react";
import type { PopoverPlacement } from "@ds";
import { cn } from "@ds/lib/cn";
import { useClickOutside } from "@ds/lib/useClickOutside";
import type { PopoverExample } from "@/data/ui2/popovers";
import { ToneButton } from "./ToneButton";
import { toneBg } from "./tones";

/** Mesmas posições do `Popover` do DS. */
const placementClass: Record<PopoverPlacement, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export type RichPopoverProps = PopoverExample & {
  trigger: "click" | "hover";
  /** Pinta cabeçalho e corpo com a cor do tom (exemplos "Custom Popovers"); sem isso, o painel é claro. */
  colored?: boolean;
};

/**
 * Popover que o DS não cobre: abre ao passar o mouse e/ou usa cabeçalho + corpo na mesma cor.
 * Segue o contrato do DS (`role="dialog"`, Escape e clique fora).
 */
export function RichPopover({ label, title, body, placement, tone, trigger, colored = false }: RichPopoverProps) {
  const id = useId();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [open, setOpen] = useState(false);

  useClickOutside(open && trigger === "click", () => setOpen(false), rootRef);

  const hoverHandlers =
    trigger === "hover"
      ? { onMouseEnter: () => setOpen(true), onMouseLeave: () => setOpen(false), onFocus: () => setOpen(true), onBlur: () => setOpen(false) }
      : {};

  return (
    <span
      ref={rootRef}
      className="relative inline-flex"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      {...hoverHandlers}
    >
      <ToneButton
        type="button"
        tone={tone}
        aria-expanded={open}
        aria-controls={id}
        onClick={trigger === "click" ? () => setOpen((value) => !value) : undefined}
      >
        {label}
      </ToneButton>
      {open ? (
        <div
          id={id}
          role="dialog"
          className={cn(
            "absolute z-40 rounded-ds-md text-start shadow-[var(--shadow-ds-product)]",
            colored ? "w-55 text-ds-on-primary" : "w-70 border border-ds-hairline bg-ds-canvas",
            placementClass[placement],
          )}
        >
          <div
            className={cn(
              "rounded-t-ds-md px-3.5 py-3 font-ds-text text-ds-body font-semibold",
              colored ? cn(toneBg[tone], "text-ds-on-primary") : "border-b border-ds-hairline bg-ds-canvas-parchment text-ds-ink",
            )}
          >
            {title}
          </div>
          <div
            className={cn(
              "rounded-b-ds-md font-ds-text text-ds-body",
              colored ? cn("px-4 py-2 text-ds-on-primary", toneBg[tone]) : "p-5 text-ds-ink-muted-80",
            )}
          >
            {body}
          </div>
        </div>
      ) : null}
    </span>
  );
}
