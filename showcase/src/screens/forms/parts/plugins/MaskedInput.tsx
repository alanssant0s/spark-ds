import { useState } from "react";
import { InputField } from "../InputField";
import { applyMask } from "./maskEngine";

/** Campo de texto que formata o que é digitado conforme `format`. */
export function MaskedInput({
  format,
  reverse = false,
  label,
}: {
  format: string;
  reverse?: boolean;
  label: string;
}) {
  const [value, setValue] = useState("");
  return (
    <InputField
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={value}
      maxLength={format.includes("#") ? undefined : format.length}
      onChange={(event) => setValue(applyMask(event.target.value, format, reverse))}
    />
  );
}
