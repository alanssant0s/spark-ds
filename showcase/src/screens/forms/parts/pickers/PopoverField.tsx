import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { useClickOutside } from "@ds/lib/useClickOutside";
import { Icon } from "@/components/Icon";
import { CONTROL_SIZE_CLASS, FIELD_FRAME_CLASS, FOCUS_RING_CLASS } from "../fieldStyles";

export type PopoverFieldProps = {
  /** Nome acessível do campo. */
  label: string;
  /** Texto exibido (vazio mostra o `placeholder`). */
  display: string;
  placeholder?: string;
  leadingIcon?: string;
  trailingIcon?: string;
  /** Conteúdo do popover; recebe `close` para fechar após a seleção. */
  children: (close: () => void) => ReactNode;
};

/** Campo com aparência de input que abre um popover (calendário, hora, atalhos). */
export function PopoverField({
  label,
  display,
  placeholder = "",
  leadingIcon,
  trailingIcon,
  children,
}: PopoverFieldProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = () => setOpen(false);

  useClickOutside(open, close, rootRef);

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          FIELD_FRAME_CLASS,
          CONTROL_SIZE_CLASS.md,
          FOCUS_RING_CLASS,
          "flex w-full items-center gap-2 px-3 text-left font-ds-text hover:border-ds-ink-muted-48",
        )}
      >
        {leadingIcon ? <Icon name={leadingIcon} className="size-3.5 shrink-0 text-ds-ink" /> : null}
        <span className={cn("min-w-0 flex-1 truncate", !display && "text-ds-ink-muted-48")}>
          {display || placeholder}
        </span>
        {trailingIcon ? <Icon name={trailingIcon} className="size-3.5 shrink-0 text-ds-ink" /> : null}
      </button>
      {open ? (
        <div id={panelId} role="dialog" aria-label={label} className="absolute left-0 top-full z-30 mt-1">
          {children(close)}
        </div>
      ) : null}
    </div>
  );
}
