import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { FOCUS_RING_CLASS } from "./fieldStyles";
import { TONE_CHECKED, type Tone } from "./tones";

export type ChoiceKind = "checkbox" | "radio" | "switch";
export type ChoiceSize = "md" | "lg" | "xl";

const BOX_SIZE_CLASS: Record<ChoiceSize, string> = {
  md: "size-4.5",
  lg: "size-5",
  xl: "size-6.25",
};

const RADIO_SIZE_CLASS: Record<ChoiceSize, string> = {
  md: "size-4.5",
  lg: "size-5",
  xl: "size-6",
};

const SWITCH_SIZE_CLASS: Record<ChoiceSize, string> = {
  md: "h-5 w-7.5 checked:before:translate-x-2.5",
  lg: "h-5 w-7.5 checked:before:translate-x-2.5",
  xl: "h-6 w-9.5 checked:before:translate-x-3.5",
};

const CHECK_MARK_CLASS =
  "after:absolute after:left-[31%] after:top-[10%] after:h-[58%] after:w-[30%] after:rotate-45 after:border-b-2 after:border-r-2 after:border-solid after:border-white after:opacity-0 after:content-[''] checked:after:opacity-100";

const RADIO_DOT_CLASS =
  "after:absolute after:inset-[28%] after:rounded-full after:bg-white after:opacity-0 after:content-[''] checked:after:opacity-100";

const SWITCH_KNOB_CLASS =
  "before:absolute before:left-0.5 before:top-0.5 before:h-[calc(100%-0.25rem)] before:aspect-square before:rounded-full before:bg-white before:shadow-sm before:transition-transform before:content-['']";

function controlClass(kind: ChoiceKind, size: ChoiceSize, tone: Tone, light: boolean): string {
  const common = cn(
    "relative shrink-0 cursor-pointer appearance-none border border-solid transition-colors disabled:cursor-not-allowed",
    FOCUS_RING_CLASS,
    TONE_CHECKED[tone],
  );
  if (kind === "checkbox") {
    return cn(
      common,
      BOX_SIZE_CLASS[size],
      "rounded-ds-xs",
      CHECK_MARK_CLASS,
      light ? "border-ds-hairline bg-ds-surface-pearl" : "border-ds-hairline bg-ds-canvas",
    );
  }
  if (kind === "radio") {
    return cn(common, RADIO_SIZE_CLASS[size], "rounded-full border-ds-hairline bg-ds-canvas", RADIO_DOT_CLASS);
  }
  return cn(
    common,
    SWITCH_SIZE_CLASS[size],
    "rounded-full border-transparent bg-ds-hairline disabled:opacity-60",
    SWITCH_KNOB_CLASS,
  );
}

export type ChoiceControlProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  kind?: ChoiceKind;
  label?: ReactNode;
  tone?: Tone;
  size?: ChoiceSize;
  /** Fundo cinza claro quando desmarcado ("Light Checkbox"). */
  light?: boolean;
  /** Controle à direita do rótulo (`flex-row-reverse`). */
  reverse?: boolean;
  /** Estado `indeterminate` do checkbox. */
  indeterminate?: boolean;
  /** Estado inválido: borda, marca e rótulo em vermelho. */
  invalid?: boolean;
  wrapperClassName?: string;
  labelClassName?: string;
};

/**
 * Checkbox, radio ou switch nativo com os tamanhos e cores do Paces.
 * O DS só oferece a variante `primary`; aqui há tom e tamanho configuráveis.
 */
export function ChoiceControl({
  kind = "checkbox",
  label,
  tone = "primary",
  size = "md",
  light = false,
  reverse = false,
  indeterminate = false,
  invalid = false,
  id,
  disabled,
  className,
  wrapperClassName,
  labelClassName,
  ...props
}: ChoiceControlProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={cn("flex items-center gap-2", reverse && "flex-row-reverse", wrapperClassName)}>
      <input
        id={fieldId}
        type={kind === "radio" ? "radio" : "checkbox"}
        role={kind === "switch" ? "switch" : undefined}
        disabled={disabled}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate;
        }}
        aria-invalid={invalid || undefined}
        className={cn(
          controlClass(kind, size, invalid ? "danger" : tone, light),
          invalid && "border-ds-danger!",
          className,
        )}
        {...props}
      />
      {label ? (
        <label
          htmlFor={fieldId}
          className={cn(
            "font-ds-text text-ds-body font-semibold",
            invalid ? "text-ds-danger" : "text-ds-ink",
            disabled ? "cursor-not-allowed" : "cursor-pointer",
            labelClassName,
          )}
        >
          {label}
        </label>
      ) : null}
    </div>
  );
}
