import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { SearchGlyph } from "../../lib/icons";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import { Text } from "../Text";

export type CommandSearchItem = {
  id: string;
  label: string;
  description?: string;
  section?: string;
  icon?: ReactNode;
  onSelect: () => void;
};

export type CommandSearchProps = {
  items: CommandSearchItem[];
  placeholder?: string;
  className?: string;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Uncontrolled default. */
  defaultOpen?: boolean;
};

function isMacPlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
}

function ShortcutHint() {
  const mac = isMacPlatform();
  return (
    <kbd className="inline-flex items-center gap-0.5 rounded-ds-sm border border-ds-hairline bg-ds-canvas-parchment px-1.5 py-0.5 font-ds-text text-[10px] font-medium tracking-wide text-ds-ink-muted-48">
      {mac ? "⌘" : "Ctrl"}
      <span className="opacity-70">K</span>
    </kbd>
  );
}

export function CommandSearchTrigger({
  onClick,
  className,
  label = "Buscar",
}: {
  onClick: () => void;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 rounded-ds-md px-2.5 text-left transition-colors hover:bg-ds-surface-pearl",
        className,
      )}
      aria-label={`${label} (atalho teclado)`}
    >
      <SearchGlyph className="size-4 shrink-0 text-ds-ink-muted-80" />
      <span className="hidden min-w-0 truncate font-ds-text text-ds-body tracking-[-0.374px] text-ds-ink-muted-48 sm:inline">
        {label}
      </span>
      <span className="hidden sm:inline">
        <ShortcutHint />
      </span>
    </button>
  );
}

function groupItems(items: CommandSearchItem[]) {
  return items.reduce<Record<string, CommandSearchItem[]>>((acc, item) => {
    const section = item.section ?? "Resultados";
    if (!acc[section]) acc[section] = [];
    acc[section].push(item);
    return acc;
  }, {});
}

export function CommandSearch({
  items,
  placeholder = "Buscar…",
  className,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
}: CommandSearchProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    onOpenChange?.(next);
    if (openProp === undefined) setUncontrolledOpen(next);
  };

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = `${item.label} ${item.description ?? ""} ${item.section ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  const grouped = useMemo(() => groupItems(filtered), [filtered]);
  const flat = filtered;

  useBodyScrollLock(open);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange?.(true);
        if (openProp === undefined) setUncontrolledOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange, openProp]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }
    const frame = window.requestAnimationFrame(() =>
      inputRef.current?.focus({ preventScroll: true }),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectItem = (item: CommandSearchItem) => {
    item.onSelect();
    setOpen(false);
  };

  const triggerLabel = placeholder.replace(/[.…]+$/, "") || "Buscar";

  const palette =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[300] flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]"
            data-ds-command-search
          >
            <button
              type="button"
              aria-label="Fechar busca"
              className="absolute inset-0 bg-ds-surface-black/45 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div
              role="dialog"
              aria-modal
              aria-label="Busca rápida"
              className="relative z-[301] w-full max-w-xl overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas shadow-[0_8px_40px_rgba(0,0,0,0.18)]"
            >
              <div className="flex items-center gap-3 border-b border-ds-hairline px-4">
                <SearchGlyph className="size-4 shrink-0 text-ds-ink-muted-48" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={placeholder}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  className="h-14 min-w-0 flex-1 bg-transparent font-ds-text text-ds-body tracking-[-0.374px] text-ds-ink outline-none placeholder:text-ds-ink-muted-48"
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.preventDefault();
                      setOpen(false);
                      return;
                    }
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      setActiveIndex((index) =>
                        Math.min(index + 1, Math.max(flat.length - 1, 0)),
                      );
                      return;
                    }
                    if (event.key === "ArrowUp") {
                      event.preventDefault();
                      setActiveIndex((index) => Math.max(index - 1, 0));
                      return;
                    }
                    if (event.key === "Enter" && flat[activeIndex]) {
                      event.preventDefault();
                      selectItem(flat[activeIndex]);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="shrink-0 cursor-pointer rounded-ds-md px-2.5 py-1.5 font-ds-text text-ds-caption text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
                >
                  Cancelar
                </button>
              </div>

              <div
                id={listId}
                role="listbox"
                className="max-h-[min(420px,55vh)] overflow-y-auto p-2"
              >
                {flat.length === 0 ? (
                  <div className="px-3 py-8 text-center">
                    <Text variant="body" tone="muted-80">
                      Nenhum resultado para “{query}”.
                    </Text>
                  </div>
                ) : (
                  Object.entries(grouped).map(([section, sectionItems]) => (
                    <div key={section} className="mb-1">
                      <Text
                        variant="micro-legal"
                        tone="muted-48"
                        className="block px-3 py-2 tracking-[0.1em] uppercase"
                      >
                        {section}
                      </Text>
                      <ul className="flex flex-col gap-0.5">
                        {sectionItems.map((item) => {
                          const index = flat.findIndex(
                            (candidate) => candidate.id === item.id,
                          );
                          const active = index === activeIndex;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={active}
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={() => selectItem(item)}
                                className={cn(
                                  "flex w-full cursor-pointer items-center gap-3 rounded-ds-md px-3 py-2.5 text-left transition-colors",
                                  active
                                    ? "bg-ds-primary/10 text-ds-ink"
                                    : "text-ds-ink hover:bg-ds-surface-pearl",
                                )}
                              >
                                <span
                                  className={cn(
                                    "inline-flex size-9 shrink-0 items-center justify-center rounded-ds-md",
                                    active
                                      ? "bg-ds-primary/15 text-ds-primary"
                                      : "bg-ds-canvas-parchment text-ds-ink-muted-80",
                                  )}
                                >
                                  {item.icon ?? <SearchGlyph className="size-3.5" />}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <Text
                                    variant="body-strong"
                                    as="span"
                                    className="block truncate"
                                  >
                                    {item.label}
                                  </Text>
                                  {item.description ? (
                                    <Text
                                      variant="caption"
                                      tone="muted-80"
                                      as="span"
                                      className="mt-0.5 block truncate"
                                    >
                                      {item.description}
                                    </Text>
                                  ) : null}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-ds-hairline bg-ds-canvas-parchment/60 px-4 py-2">
                <Text variant="fine-print" tone="muted-48">
                  ↑↓ navegar · Enter abrir · Esc fechar
                </Text>
                <ShortcutHint />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <CommandSearchTrigger
        className={className}
        onClick={() => setOpen(true)}
        label={triggerLabel}
      />
      {palette}
    </>
  );
}
