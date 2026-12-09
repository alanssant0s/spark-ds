import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export type TooltipProps = {
  content: ReactNode;
  children: ReactElement;
  side?: TooltipSide;
  className?: string;
  delayMs?: number;
};

type TriggerProps = {
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
  "aria-describedby"?: string;
};

export function Tooltip({
  content,
  children,
  side = "top",
  className,
  delayMs = 180,
}: TooltipProps) {
  const id = useId();
  const triggerRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<CSSProperties>({});
  const timer = useRef<number | null>(null);

  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delayMs);
  };

  const hide = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(false);
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const gap = 8;
    const style: CSSProperties = { position: "fixed", zIndex: 60 };
    if (side === "top") {
      style.left = rect.left + rect.width / 2;
      style.top = rect.top - gap;
      style.transform = "translate(-50%, -100%)";
    } else if (side === "bottom") {
      style.left = rect.left + rect.width / 2;
      style.top = rect.bottom + gap;
      style.transform = "translate(-50%, 0)";
    } else if (side === "left") {
      style.left = rect.left - gap;
      style.top = rect.top + rect.height / 2;
      style.transform = "translate(-100%, -50%)";
    } else {
      style.left = rect.right + gap;
      style.top = rect.top + rect.height / 2;
      style.transform = "translate(0, -50%)";
    }
    setCoords(style);
  }, [open, side]);

  const child = Children.only(children);
  if (!isValidElement<TriggerProps>(child)) return child;

  const trigger = cloneElement(child, {
    onMouseEnter: (event: MouseEvent) => {
      child.props.onMouseEnter?.(event);
      show();
    },
    onMouseLeave: (event: MouseEvent) => {
      child.props.onMouseLeave?.(event);
      hide();
    },
    onFocus: (event: FocusEvent) => {
      child.props.onFocus?.(event);
      show();
    },
    onBlur: (event: FocusEvent) => {
      child.props.onBlur?.(event);
      hide();
    },
    "aria-describedby": open ? id : child.props["aria-describedby"],
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node;
    },
  } as TriggerProps & { ref: (node: HTMLElement | null) => void });

  return (
    <>
      {trigger}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              id={id}
              role="tooltip"
              style={coords}
              className={cn(
                "pointer-events-none max-w-xs rounded-ds-md border border-ds-hairline bg-ds-surface-black px-2.5 py-1.5 font-ds-text text-[12px] leading-snug text-ds-on-dark shadow-[0_8px_24px_rgba(0,0,0,0.2)]",
                className,
              )}
            >
              {content}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
