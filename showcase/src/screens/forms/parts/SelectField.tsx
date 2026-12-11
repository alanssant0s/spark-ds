import { Select, type SelectProps } from "@ds";
import { cn } from "@ds/lib/cn";
import {
  CONTROL_FLAT_START_CLASS,
  CONTROL_PAD_END,
  CONTROL_PAD_START,
  CONTROL_SHAPE_CLASS,
  CONTROL_SIZE_CLASS,
  type FieldSize,
} from "./fieldStyles";
import type { FieldTone } from "./InputField";

const TONE_BORDER_CLASS: Record<FieldTone, string> = {
  default: "",
  success: "border-ds-success! hover:border-ds-success!",
  danger: "border-ds-danger! hover:border-ds-danger!",
};

export type SelectFieldProps = Omit<SelectProps, "size" | "label" | "hint" | "error"> & {
  fieldSize?: FieldSize;
  tone?: FieldTone;
  flatStart?: boolean;
  /** Placeholder em cinza (Choices.js). Por padrão o texto aparece como valor, em cor normal. */
  mutedPlaceholder?: boolean;
};

/** `Select` do DS com a medida do Spark. */
export function SelectField({
  fieldSize = "md",
  tone = "default",
  flatStart = false,
  mutedPlaceholder = false,
  controlClassName,
  ...props
}: SelectFieldProps) {
  return (
    <Select
      {...props}
      controlClassName={cn(
        CONTROL_SIZE_CLASS[fieldSize],
        CONTROL_SHAPE_CLASS,
        CONTROL_PAD_START,
        CONTROL_PAD_END,
        TONE_BORDER_CLASS[tone],
        flatStart && CONTROL_FLAT_START_CLASS,
        mutedPlaceholder ? "text-ds-ink-muted-48!" : "text-ds-ink!",
        controlClassName,
      )}
    />
  );
}
