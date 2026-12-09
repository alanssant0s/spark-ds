import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { fieldControlClass } from "../../lib/fieldStyles";
import { focusWithoutScroll, scrollChildIntoContainer } from "../../lib/focus";
import { CheckGlyph } from "../../lib/icons";
import { useClickOutside } from "../../lib/useClickOutside";
import { FormField } from "../FormField";
import { Text } from "../Text";

export type AutocompleteOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type AutocompleteChangeEvent = { target: { value: string; name?: string } };

export type AutocompleteProps = {
  options: AutocompleteOption[];
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  /** Classes no wrapper (`FormField`) — use para largura/flex em toolbars. */
  className?: string;
  /** Classes extras no input. */
  controlClassName?: string;
  emptyMessage?: string;
  onChange?: (event: AutocompleteChangeEvent) => void;
  onValueChange?: (value: string) => void;
};

export function Autocomplete({
  options,
  label,
  hint,
  error,
  placeholder = "Buscar…",
  value: valueProp,
  defaultValue = "",
  name,
  id,
  required,
  disabled,
  className,
  controlClassName,
  emptyMessage = "Nenhum resultado",
  onChange,
  onValueChange,
}: AutocompleteProps) {
  const generatedId = useId();
  const listboxId = useId();
  const fieldId = id ?? generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const isControlled = valueProp !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = isControlled ? valueProp : uncontrolled;

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);

  const selected = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const displayValue = open ? query : (selected?.label ?? query);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options;
    return options.filter((option) =>
      option.label.toLowerCase().includes(needle),
    );
  }, [options, query]);

  const enabledOptions = useMemo(
    () => filtered.filter((option) => !option.disabled),
    [filtered],
  );

  const commit = (next: string) => {
    const option = options.find((item) => item.value === next);
    if (!isControlled) setUncontrolled(next);
    onValueChange?.(next);
    onChange?.({ target: { value: next, name } });
    setQuery(option?.label ?? "");
    setOpen(false);
    setMenuStyle(null);
    focusWithoutScroll(inputRef.current);
  };

  const clear = () => {
    if (!isControlled) setUncontrolled("");
    onValueChange?.("");
    onChange?.({ target: { value: "", name } });
    setQuery("");
    setOpen(true);
    focusWithoutScroll(inputRef.current);
  };

  useLayoutEffect(() => {
    if (!open || !inputRef.current) return;

    const update = () => {
      const rect = inputRef.current!.getBoundingClientRect();
      const menuHeight = Math.min(280, Math.max(filtered.length, 1) * 44 + 16);
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const openUp = spaceBelow < menuHeight && rect.top > spaceBelow;

      setMenuStyle({
        position: "fixed",
        left: rect.left,
        width: Math.max(rect.width, 180),
        top: openUp ? undefined : rect.bottom + 8,
        bottom: openUp ? window.innerHeight - rect.top + 8 : undefined,
        zIndex: 340,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, filtered.length]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
  }, [open, query]);

  useClickOutside(
    open,
    () => {
      setOpen(false);
      setMenuStyle(null);
    },
    rootRef,
    listRef,
  );

  useEffect(() => {
    if (!open) return;
    const option = listRef.current?.querySelector<HTMLElement>(
      `[data-autocomplete-index="${activeIndex}"]`,
    );
    scrollChildIntoContainer(viewportRef.current, option);
  }, [activeIndex, open]);

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((index) =>
        Math.min(index + 1, Math.max(enabledOptions.length - 1, 0)),
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      const option = enabledOptions[activeIndex];
      if (option) commit(option.value);
    }
  };

  const menu =
    open && menuStyle && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={fieldId}
            style={menuStyle}
            className="overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas py-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
          >
            <div
              ref={viewportRef}
              data-autocomplete-viewport
              className="max-h-[280px] overflow-y-auto p-1"
            >
              {filtered.length === 0 ? (
                <Text variant="caption" tone="muted-48" className="block px-3 py-2">
                  {emptyMessage}
                </Text>
              ) : (
                filtered.map((option) => {
                  const enabledIndex = enabledOptions.findIndex(
                    (item) => item.value === option.value,
                  );
                  const active = !option.disabled && enabledIndex === activeIndex;
                  const isSelected = option.value === value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      data-autocomplete-index={
                        option.disabled ? undefined : enabledIndex
                      }
                      aria-selected={isSelected}
                      disabled={option.disabled}
                      onMouseEnter={() => {
                        if (!option.disabled && enabledIndex >= 0) {
                          setActiveIndex(enabledIndex);
                        }
                      }}
                      onClick={() => {
                        if (!option.disabled) commit(option.value);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-ds-md px-3 py-2.5 text-left font-ds-text text-ds-body tracking-[-0.374px] transition-colors",
                        option.disabled && "cursor-not-allowed opacity-40",
                        active && !option.disabled
                          ? "bg-ds-primary/10 text-ds-ink"
                          : "text-ds-ink hover:bg-ds-surface-pearl",
                        isSelected && "font-semibold",
                      )}
                    >
                      <span className="min-w-0 truncate">{option.label}</span>
                      {isSelected ? (
                        <CheckGlyph className="size-3.5 text-ds-primary" />
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <FormField
      label={label}
      htmlFor={fieldId}
      hint={hint}
      error={error}
      required={required}
      className={cn(!className && "w-full", className)}
    >
      <div ref={rootRef} className="relative w-full">
        {name ? (
          <input type="hidden" name={name} value={value} required={required} />
        ) : null}
        <div className="relative">
          <input
            ref={inputRef}
            id={fieldId}
            type="text"
            role="combobox"
            autoComplete="off"
            disabled={disabled}
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-autocomplete="list"
            aria-invalid={Boolean(error)}
            aria-required={required}
            placeholder={placeholder}
            value={displayValue}
            onFocus={() => {
              setQuery(selected?.label ?? "");
              setOpen(true);
            }}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              if (value) {
                if (!isControlled) setUncontrolled("");
                onValueChange?.("");
                onChange?.({ target: { value: "", name } });
              }
            }}
            onKeyDown={onInputKeyDown}
            className={cn(
              fieldControlClass({ error: Boolean(error) }),
              "pr-9",
              controlClassName,
            )}
          />
          {(value || query) && !disabled ? (
            <button
              type="button"
              aria-label="Limpar"
              onClick={clear}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-ds-sm border-0 bg-transparent p-0.5 text-ds-ink-muted-48 transition-colors hover:text-ds-ink"
            >
              <svg viewBox="0 0 16 16" width={12} height={12} fill="none" aria-hidden>
                <path
                  d="M4 4 12 12M12 4 4 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          ) : null}
        </div>
        {menu}
      </div>
    </FormField>
  );
}
