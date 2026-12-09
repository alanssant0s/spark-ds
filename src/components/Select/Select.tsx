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
import { CheckGlyph, ChevronGlyph } from "../../lib/icons";
import { useClickOutside } from "../../lib/useClickOutside";
import { FormField } from "../FormField";
import { Text } from "../Text";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectChangeEvent = { target: { value: string; name?: string } };

export type SelectProps = {
  options: SelectOption[];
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
  className?: string;
  /** Native-like change handler used across the showcase. */
  onChange?: (event: SelectChangeEvent) => void;
  onValueChange?: (value: string) => void;
};

export function Select({
  options,
  label,
  hint,
  error,
  placeholder = "Selecionar",
  value: valueProp,
  defaultValue = "",
  name,
  id,
  required,
  disabled,
  className,
  onChange,
  onValueChange,
}: SelectProps) {
  const generatedId = useId();
  const listboxId = useId();
  const fieldId = id ?? generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isControlled = valueProp !== undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = isControlled ? valueProp : uncontrolled;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});

  const selected = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const enabledOptions = useMemo(
    () => options.filter((option) => !option.disabled),
    [options],
  );

  const commit = (next: string) => {
    if (!isControlled) setUncontrolled(next);
    onValueChange?.(next);
    onChange?.({ target: { value: next, name } });
    setOpen(false);
    triggerRef.current?.focus();
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;

    const update = () => {
      const rect = triggerRef.current!.getBoundingClientRect();
      const menuHeight = Math.min(280, enabledOptions.length * 44 + 16);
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
  }, [open, enabledOptions.length]);

  useEffect(() => {
    if (!open) return;
    const selectedIndex = Math.max(
      0,
      enabledOptions.findIndex((option) => option.value === value),
    );
    setActiveIndex(selectedIndex);
  }, [open, enabledOptions, value]);

  useClickOutside(open, () => setOpen(false), rootRef, listRef);

  useEffect(() => {
    if (!open) return;
    const option = listRef.current?.querySelector<HTMLElement>(
      `[data-select-index="${activeIndex}"]`,
    );
    option?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, enabledOptions.length - 1));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(enabledOptions.length - 1, 0));
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const option = enabledOptions[activeIndex];
      if (option) commit(option.value);
    }
  };

  const menu =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={fieldId}
            style={menuStyle}
            className="overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas py-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)] outline-none"
            onKeyDown={onListKeyDown}
          >
            <div className="max-h-[280px] overflow-y-auto p-1">
              {options.length === 0 ? (
                <Text variant="caption" tone="muted-48" className="block px-3 py-2">
                  Sem opções
                </Text>
              ) : (
                options.map((option) => {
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
                      data-select-index={option.disabled ? undefined : enabledIndex}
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

  useEffect(() => {
    if (open) {
      const frame = window.requestAnimationFrame(() => listRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }
  }, [open]);

  return (
    <FormField
      label={label}
      htmlFor={fieldId}
      hint={hint}
      error={error}
      required={required}
    >
      <div ref={rootRef} className="relative w-full">
        {name ? (
          <input type="hidden" name={name} value={value} required={required} />
        ) : null}
        <button
          ref={triggerRef}
          id={fieldId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          aria-invalid={Boolean(error)}
          aria-required={required}
          onClick={() => setOpen((current) => !current)}
          onKeyDown={onTriggerKeyDown}
          className={cn(
            fieldControlClass({ error: Boolean(error) }),
            "inline-flex items-center justify-between gap-3 text-left",
            !selected && "text-ds-ink-muted-48",
            className,
          )}
        >
          <span className="min-w-0 truncate">
            {selected?.label ?? placeholder}
          </span>
          <ChevronGlyph open={open} className="text-ds-ink-muted-48" />
        </button>
        {menu}
      </div>
    </FormField>
  );
}
