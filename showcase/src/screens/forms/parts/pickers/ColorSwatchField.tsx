import { useId, useState } from "react";
import { cn } from "@ds/lib/cn";
import { FOCUS_RING_CLASS } from "../fieldStyles";

/** Padrão xadrez (transparência) feito só com tokens: dois gradientes sobrepostos. */
const CHECKERBOARD_CLASS =
  "bg-[linear-gradient(45deg,var(--color-ds-ink-muted-48)_25%,transparent_25%,transparent_75%,var(--color-ds-ink-muted-48)_75%),linear-gradient(45deg,var(--color-ds-ink-muted-48)_25%,var(--color-ds-canvas)_25%,var(--color-ds-canvas)_75%,var(--color-ds-ink-muted-48)_75%)] bg-size-[8px_8px] bg-position-[0_0,4px_4px]";

/** Valor usado pelo `<input type="color">` quando a amostra está vazia. */
const EMPTY_PICKER_VALUE = "#000000";

/**
 * Amostra de cor clicável: um `<input type="color">` nativo invisível sobre o
 * bloco colorido abre o seletor do navegador.
 */
export function ColorSwatchField({ label, initial }: { label: string; initial: string }) {
  const [color, setColor] = useState(initial);
  const inputId = useId();

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "relative block h-9 w-37.5 cursor-pointer overflow-hidden rounded-ds-xs focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ds-primary-focus",
        !color && CHECKERBOARD_CLASS,
      )}
      style={color ? { backgroundColor: color } : undefined}
    >
      <span className="sr-only">{label}</span>
      <input
        id={inputId}
        type="color"
        value={color || EMPTY_PICKER_VALUE}
        onChange={(event) => setColor(event.target.value)}
        className={cn("absolute inset-0 size-full cursor-pointer opacity-0", FOCUS_RING_CLASS)}
      />
    </label>
  );
}
