import type { ReactNode } from "react";
import { TextField, type TextFieldProps } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  CONTROL_FLAT_END_CLASS,
  CONTROL_FLAT_START_CLASS,
  CONTROL_PAD_END,
  CONTROL_PAD_END_ICON,
  CONTROL_PAD_START,
  CONTROL_PAD_START_ICON,
  CONTROL_PILL_CLASS,
  CONTROL_SHAPE_CLASS,
  CONTROL_SIZE_CLASS,
  type FieldSize,
} from "./fieldStyles";

export type FieldTone = "default" | "success" | "danger";

const TONE_BORDER_CLASS: Record<FieldTone, string> = {
  default: "",
  success: "border-ds-success! hover:border-ds-success!",
  danger: "border-ds-danger! hover:border-ds-danger!",
};

const TONE_ICON: Record<Exclude<FieldTone, "default">, { name: string; className: string }> = {
  success: { name: "tabler:check", className: "text-ds-success" },
  danger: { name: "tabler:info-circle", className: "text-ds-danger" },
};

export type InputFieldProps = Omit<TextFieldProps, "size" | "error" | "hint" | "label" | "leading" | "trailing"> & {
  fieldSize?: FieldSize;
  tone?: FieldTone;
  /** Mostra o ícone de check/alerta do `tone` dentro do campo. */
  toneIcon?: boolean;
  pill?: boolean;
  /** Controle estático (`readonly` sem borda nem fundo). */
  plain?: boolean;
  flatStart?: boolean;
  flatEnd?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
};

/** `TextField` do DS com a medida e os estados visuais do Paces. */
export function InputField({
  fieldSize = "md",
  tone = "default",
  toneIcon = true,
  pill = false,
  plain = false,
  flatStart = false,
  flatEnd = false,
  leading,
  trailing,
  className,
  controlClassName,
  ...props
}: InputFieldProps) {
  const toneTrailing =
    tone !== "default" && toneIcon ? (
      <span className="pointer-events-none pe-1.5">
        <Icon name={TONE_ICON[tone].name} className={cn("size-4", TONE_ICON[tone].className)} />
      </span>
    ) : null;
  const endSlot = trailing ?? toneTrailing;

  return (
    <TextField
      {...props}
      leading={leading}
      trailing={endSlot}
      className={className}
      controlClassName={cn(
        CONTROL_SIZE_CLASS[fieldSize],
        CONTROL_SHAPE_CLASS,
        leading ? CONTROL_PAD_START_ICON : CONTROL_PAD_START,
        endSlot ? CONTROL_PAD_END_ICON : CONTROL_PAD_END,
        TONE_BORDER_CLASS[tone],
        pill && CONTROL_PILL_CLASS,
        flatStart && CONTROL_FLAT_START_CLASS,
        flatEnd && CONTROL_FLAT_END_CLASS,
        plain && "border-transparent! bg-transparent! hover:border-transparent!",
        controlClassName,
      )}
    />
  );
}
