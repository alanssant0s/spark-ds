import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import {
  addMonths,
  compareIsoDay,
  formatIsoDayPt,
  MONTH_LABELS_PT,
  monthDayGrid,
  parseIsoDay,
  startOfMonth,
  toIsoDay,
  WEEKDAY_LABELS_PT,
} from "../../lib/date";
import { fieldControlClass, type FieldControlSize } from "../../lib/fieldStyles";
import { ChevronGlyph, SideChevronGlyph } from "../../lib/icons";
import { useClickOutside } from "../../lib/useClickOutside";
import { FormField } from "../FormField";
import { Text } from "../Text";

export type DateRangeValue = {
  from: string;
  to: string;
};

export type DateRangePickerProps = {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  size?: FieldControlSize;
  /** ISO day `YYYY-MM-DD`. */
  from?: string;
  /** ISO day `YYYY-MM-DD`. */
  to?: string;
  minDate?: string | null;
  maxDate?: string | null;
  placeholder?: string;
  className?: string;
  onRangeChange?: (range: DateRangeValue) => void;
};

function menuPositionFor(trigger: HTMLElement): CSSProperties {
  const rect = trigger.getBoundingClientRect();
  const menuWidth = Math.min(560, Math.max(320, window.innerWidth - 24));
  const left = Math.min(
    Math.max(12, rect.left),
    window.innerWidth - menuWidth - 12,
  );
  const spaceBelow = window.innerHeight - rect.bottom - 12;
  const openUp = spaceBelow < 360 && rect.top > spaceBelow;

  return {
    position: "fixed",
    left,
    width: menuWidth,
    top: openUp ? undefined : rect.bottom + 8,
    bottom: openUp ? window.innerHeight - rect.top + 8 : undefined,
    zIndex: 340,
  };
}

function isDisabledDay(
  iso: string,
  minDate?: string | null,
  maxDate?: string | null,
): boolean {
  if (minDate && compareIsoDay(iso, minDate) < 0) return true;
  if (maxDate && compareIsoDay(iso, maxDate) > 0) return true;
  return false;
}

function MonthCalendar({
  month,
  from,
  to,
  hover,
  selecting,
  minDate,
  maxDate,
  onPick,
  onHover,
}: {
  month: Date;
  from: string;
  to: string;
  hover: string;
  selecting: boolean;
  minDate?: string | null;
  maxDate?: string | null;
  onPick: (iso: string) => void;
  onHover: (iso: string) => void;
}) {
  const cells = useMemo(() => monthDayGrid(month), [month]);
  const previewEnd = selecting && hover ? hover : to;
  const rangeStart =
    from && previewEnd && compareIsoDay(from, previewEnd) > 0
      ? previewEnd
      : from;
  const rangeEnd =
    from && previewEnd && compareIsoDay(from, previewEnd) > 0
      ? from
      : previewEnd;

  return (
    <div className="min-w-0 flex-1">
      <Text
        variant="caption-strong"
        className="mb-2 block px-1 text-center tracking-[-0.02em]"
      >
        {MONTH_LABELS_PT[month.getMonth()]} {month.getFullYear()}
      </Text>
      <div className="mb-1 grid grid-cols-7 gap-0.5">
        {WEEKDAY_LABELS_PT.map((day) => (
          <span
            key={day}
            className="py-1 text-center font-ds-text text-[11px] font-medium text-ds-ink-muted-48"
          >
            {day}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, index) => {
          if (!day) {
            return <span key={`e-${index}`} className="size-9" />;
          }
          const iso = toIsoDay(day);
          const disabled = isDisabledDay(iso, minDate, maxDate);
          const isStart = Boolean(from && iso === from);
          const isEnd = Boolean(to && iso === to);
          const inRange =
            Boolean(rangeStart && rangeEnd) &&
            compareIsoDay(iso, rangeStart) >= 0 &&
            compareIsoDay(iso, rangeEnd) <= 0;
          const isEdge = isStart || isEnd || (selecting && hover === iso);

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onPick(iso)}
              onMouseEnter={() => onHover(iso)}
              className={cn(
                "relative inline-flex size-9 cursor-pointer items-center justify-center rounded-ds-md border-0 font-ds-text text-[13px] leading-none transition-colors",
                disabled && "cursor-not-allowed opacity-30",
                !disabled && !isEdge && inRange && "bg-ds-primary/10 text-ds-ink",
                !disabled &&
                  !isEdge &&
                  !inRange &&
                  "bg-transparent text-ds-ink hover:bg-ds-surface-pearl",
                isEdge &&
                  "bg-ds-primary font-semibold text-ds-on-primary hover:bg-ds-primary",
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Intervalo de datas em calendário dual: 1º clique = início, 2º = fim.
 * Valores em ISO day (`YYYY-MM-DD`).
 */
export function DateRangePicker({
  label,
  hint,
  error,
  required,
  disabled,
  size = "md",
  from = "",
  to = "",
  minDate,
  maxDate,
  placeholder = "Selecionar período",
  className,
  onRangeChange,
}: DateRangePickerProps) {
  const generatedId = useId();
  const fieldId = generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties | null>(null);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);
  const [selecting, setSelecting] = useState(false);
  const [hover, setHover] = useState("");
  const [viewMonth, setViewMonth] = useState(() =>
    startOfMonth(parseIsoDay(from) ?? new Date()),
  );

  useEffect(() => {
    if (!open) {
      setDraftFrom(from);
      setDraftTo(to);
      setSelecting(false);
      setHover("");
    }
  }, [from, to, open]);

  const openMenu = () => {
    if (disabled) return;
    const anchor = parseIsoDay(from) ?? new Date();
    setViewMonth(startOfMonth(anchor));
    setDraftFrom(from);
    setDraftTo(to);
    setSelecting(false);
    setHover("");
    if (triggerRef.current) {
      setMenuStyle(menuPositionFor(triggerRef.current));
    }
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setMenuStyle(null);
    setSelecting(false);
    setHover("");
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const update = () => {
      if (!triggerRef.current) return;
      setMenuStyle(menuPositionFor(triggerRef.current));
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useClickOutside(open, closeMenu, rootRef, panelRef);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const commitRange = (nextFrom: string, nextTo: string) => {
    const ordered =
      compareIsoDay(nextFrom, nextTo) <= 0
        ? { from: nextFrom, to: nextTo }
        : { from: nextTo, to: nextFrom };
    setDraftFrom(ordered.from);
    setDraftTo(ordered.to);
    onRangeChange?.(ordered);
    closeMenu();
  };

  const onPick = (iso: string) => {
    if (!selecting || !draftFrom) {
      setDraftFrom(iso);
      setDraftTo("");
      setSelecting(true);
      setHover(iso);
      return;
    }
    commitRange(draftFrom, iso);
  };

  const display = useMemo(() => {
    if (from && to) {
      return `${formatIsoDayPt(from)} – ${formatIsoDayPt(to)}`;
    }
    if (from) return `${formatIsoDayPt(from)} – …`;
    return "";
  }, [from, to]);

  const rightMonth = addMonths(viewMonth, 1);

  const panel =
    open && menuStyle && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={panelRef}
            role="dialog"
            aria-label={label ?? "Selecionar intervalo de datas"}
            style={menuStyle}
            className="overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas p-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
            data-ds-floating
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label="Mês anterior"
                onClick={() => setViewMonth((month) => addMonths(month, -1))}
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-transparent text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
              >
                <SideChevronGlyph className="size-3.5 rotate-180" />
              </button>
              <Text variant="fine-print" tone="muted-80" className="text-center">
                {selecting
                  ? "Escolha a data final"
                  : "Escolha a data inicial, depois a final"}
              </Text>
              <button
                type="button"
                aria-label="Próximo mês"
                onClick={() => setViewMonth((month) => addMonths(month, 1))}
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-md border-0 bg-transparent text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
              >
                <SideChevronGlyph className="size-3.5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
              <MonthCalendar
                month={viewMonth}
                from={draftFrom}
                to={draftTo}
                hover={hover}
                selecting={selecting}
                minDate={minDate}
                maxDate={maxDate}
                onPick={onPick}
                onHover={setHover}
              />
              <MonthCalendar
                month={rightMonth}
                from={draftFrom}
                to={draftTo}
                hover={hover}
                selecting={selecting}
                minDate={minDate}
                maxDate={maxDate}
                onPick={onPick}
                onHover={setHover}
              />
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
      size={size}
      className={cn(!className && "w-full", className)}
    >
      <div ref={rootRef} className="relative w-full">
        <button
          ref={triggerRef}
          id={fieldId}
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-invalid={Boolean(error)}
          aria-required={required}
          onClick={() => {
            if (open) closeMenu();
            else openMenu();
          }}
          className={cn(
            fieldControlClass({ error: Boolean(error), size }),
            "inline-flex items-center justify-between gap-2 text-left",
            !display && "text-ds-ink-muted-48",
          )}
        >
          <span className="min-w-0 truncate">{display || placeholder}</span>
          <ChevronGlyph open={open} className="shrink-0 text-ds-ink-muted-48" />
        </button>
        {panel}
      </div>
    </FormField>
  );
}
