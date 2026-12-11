import { useState } from "react";
import type { SelectOption } from "@ds";
import { Icon } from "@/components/Icon";
import { SelectField } from "../SelectField";

/**
 * Select simples no estilo Choices.js: placeholder cinza e, opcionalmente,
 * botão para limpar o valor (`removeItem`).
 */
export function ChoicesSingleSelect({
  options,
  placeholder,
  defaultValue = "",
  removable = false,
  ariaLabel,
}: {
  options: readonly SelectOption[];
  placeholder?: string;
  defaultValue?: string;
  removable?: boolean;
  ariaLabel: string;
}) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className="relative">
      <SelectField
        aria-label={ariaLabel}
        options={[...options]}
        placeholder={placeholder}
        value={value}
        onValueChange={setValue}
        mutedPlaceholder={value === ""}
      />
      {removable && value ? (
        <button
          type="button"
          aria-label="Clear selection"
          onClick={() => setValue("")}
          className="absolute right-9 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-ds-xs text-ds-ink-muted-48 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name="tabler:x" className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
