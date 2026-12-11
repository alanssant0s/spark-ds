import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@ds/lib/cn";
import { useClickOutside } from "@ds/lib/useClickOutside";
import { Icon } from "@/components/Icon";
import type { OptionGroup } from "@/data/forms/optionGroups";
import { FIELD_FRAME_CLASS } from "./fieldStyles";

export type TagChipStyle = "choices" | "choices-purple" | "select2";

const CHIP_CLASS: Record<TagChipStyle, string> = {
  choices: "border-ds-primary bg-ds-primary text-ds-on-primary",
  "choices-purple": "border-ds-secondary bg-ds-secondary text-ds-on-primary",
  select2: "border-ds-hairline bg-ds-canvas-parchment text-ds-ink",
};

const REMOVE_DIVIDER_CLASS: Record<TagChipStyle, string> = {
  choices: "border-white/40",
  "choices-purple": "border-white/40",
  select2: "border-ds-hairline",
};

export type TagInputProps = {
  id?: string;
  value: readonly string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  /** Com `groups` o campo vira um select múltiplo; sem, aceita texto livre (Enter ou vírgula). */
  groups?: readonly OptionGroup[];
  removable?: boolean;
  /** Máximo de valores (modo texto). */
  limit?: number;
  unique?: boolean;
  disabled?: boolean;
  chipStyle?: TagChipStyle;
  "aria-label"?: string;
};

/**
 * Campo de tags estilo Choices.js/Select2: chips com botão de remover,
 * lista de opções agrupadas ou texto livre. Sem dependências.
 */
export function TagInput({
  id,
  value,
  onChange,
  placeholder,
  groups,
  removable = false,
  limit,
  unique = true,
  disabled = false,
  chipStyle = "choices",
  "aria-label": ariaLabel,
}: TagInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  useClickOutside(open, () => setOpen(false), rootRef);

  const hasOptions = Boolean(groups);
  const atLimit = limit !== undefined && value.length >= limit;

  const visibleGroups = useMemo(() => {
    if (!groups) return [];
    const needle = query.trim().toLowerCase();
    return groups
      .map((group) => ({
        ...group,
        options: group.options.filter(
          (option) => !value.includes(option.value) && option.label.toLowerCase().includes(needle),
        ),
      }))
      .filter((group) => group.options.length > 0);
  }, [groups, query, value]);

  const add = (next: string) => {
    const trimmed = next.trim();
    if (!trimmed || atLimit) return;
    if (unique && value.includes(trimmed)) return;
    onChange([...value, trimmed]);
    setQuery("");
  };

  const remove = (item: string) => onChange(value.filter((current) => current !== item));

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && query === "" && removable && value.length > 0) {
      remove(value[value.length - 1]);
      return;
    }
    if (hasOptions) {
      if (event.key === "Escape") setOpen(false);
      return;
    }
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(query);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <div
        className={cn(
          FIELD_FRAME_CLASS,
          "flex min-h-9.25 w-full cursor-text flex-wrap items-center gap-1.5 px-1.5 py-1",
          disabled && "cursor-not-allowed bg-ds-canvas-parchment",
        )}
        onClick={() => {
          inputRef.current?.focus();
          if (hasOptions && !disabled) setOpen(true);
        }}
      >
        {value.map((item) => (
          <span
            key={item}
            className={cn(
              "inline-flex items-center rounded-ds-sm border border-solid px-2 py-0.5 font-ds-text text-[11px]",
              CHIP_CLASS[disabled ? "choices-purple" : chipStyle],
            )}
          >
            {item}
            {removable && !disabled ? (
              <button
                type="button"
                aria-label={`Remove ${item}`}
                className={cn("ms-2 inline-flex items-center border-s border-solid ps-1.5", REMOVE_DIVIDER_CLASS[chipStyle])}
                onClick={(event) => {
                  event.stopPropagation();
                  remove(item);
                }}
              >
                <Icon name="tabler:x" className="size-3" />
              </button>
            ) : null}
          </span>
        ))}
        <input
          ref={inputRef}
          id={inputId}
          aria-label={ariaLabel}
          type="text"
          value={query}
          disabled={disabled || (!hasOptions && atLimit)}
          placeholder={value.length === 0 ? placeholder : undefined}
          onChange={(event) => {
            setQuery(event.target.value);
            if (hasOptions) setOpen(true);
          }}
          onFocus={() => hasOptions && setOpen(true)}
          onKeyDown={onKeyDown}
          className="min-w-24 flex-1 border-0 bg-transparent px-1.5 py-0.5 font-ds-text text-ds-body text-ds-ink outline-none placeholder:text-ds-ink-muted-48"
        />
      </div>
      {hasOptions && open ? (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas py-1 shadow-ds-product"
        >
          {visibleGroups.length === 0 ? (
            <p className="px-3 py-2 font-ds-text text-ds-body text-ds-ink-muted-48">No choices to choose from</p>
          ) : (
            visibleGroups.map((group) => (
              <div key={group.label}>
                {group.label ? (
                  <p className="px-3 py-1.5 font-ds-text text-xs font-semibold text-ds-ink-muted-48">{group.label}</p>
                ) : null}
                {group.options.map((option) => {
                  const unavailable = group.disabled || option.disabled;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={false}
                      disabled={unavailable}
                      onClick={() => {
                        add(option.value);
                        inputRef.current?.focus();
                      }}
                      className="block w-full px-3 py-1.5 text-left font-ds-text text-ds-body text-ds-ink hover:bg-ds-canvas-parchment disabled:cursor-not-allowed disabled:text-ds-ink-muted-48 disabled:hover:bg-transparent"
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
