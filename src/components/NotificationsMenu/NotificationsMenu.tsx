import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useClickOutside } from "../../lib/useClickOutside";
import { Text } from "../Text";
import { Badge } from "../Badge";
import { Button } from "../Button";

export type NotificationPreviewItem = {
  id: string;
  text: string;
  read?: boolean;
  timeLabel?: string;
};

export type NotificationsMenuProps = {
  items: NotificationPreviewItem[];
  unreadCount?: number;
  onViewAll?: () => void;
  onSelectItem?: (id: string) => void;
  className?: string;
};

type MenuCoords = {
  top: number;
  left: number;
};

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={className}
      width={20}
      height={20}
    >
      <path
        d="M12 3.5a5 5 0 0 0-5 5v2.1c0 .7-.2 1.4-.6 2L5.2 14.4A1.2 1.2 0 0 0 6.2 16.5h11.6a1.2 1.2 0 0 0 1-2.1l-1.2-1.8c-.4-.6-.6-1.3-.6-2V8.5a5 5 0 0 0-5-5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 16.5a2.5 2.5 0 0 0 5 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Portal + fixed position: evita herdar ink branco do `.ds-shell-chrome`
 * (semi-dark / dark topbar) e não fica preso sob overflow da nav.
 */
export function NotificationsMenu({
  items,
  unreadCount,
  onViewAll,
  onSelectItem,
  className,
}: NotificationsMenuProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const unresolved =
    unreadCount ?? items.filter((item) => item.read !== true).length;

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    const menuEl = menuRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const menuWidth = menuEl?.offsetWidth ?? 352;
    const menuHeight = menuEl?.offsetHeight ?? 0;
    const gap = 8;
    const viewportPadding = 8;

    let left = rect.right - menuWidth;
    left = Math.min(
      Math.max(viewportPadding, left),
      window.innerWidth - menuWidth - viewportPadding,
    );

    const below = rect.bottom + gap;
    const above = rect.top - gap - menuHeight;
    const fitsBelow =
      below + menuHeight <= window.innerHeight - viewportPadding;
    const top = fitsBelow || above < viewportPadding ? below : above;

    setCoords({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    updatePosition();
  }, [open, updatePosition, items.length]);

  useEffect(() => {
    if (!open) return;
    const onReposition = () => updatePosition();
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useClickOutside(open, () => setOpen(false), triggerRef, menuRef);

  return (
    <div className={cn("inline-flex shrink-0", className)}>
      <div ref={triggerRef} className="inline-flex">
        <button
          type="button"
          className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-ds-pill border border-ds-hairline bg-ds-surface-pearl text-ds-ink transition-colors hover:opacity-90"
          aria-label={
            unresolved > 0
              ? `Alertas, ${unresolved} não lidas`
              : "Alertas"
          }
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <BellIcon />
          {unresolved > 0 ? (
            <span className="absolute -top-0.5 -right-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-ds-primary px-1 text-[10px] leading-5 font-semibold text-ds-on-primary">
              {unresolved > 9 ? "9+" : unresolved}
            </span>
          ) : null}
        </button>
      </div>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              data-ds-floating=""
              style={
                coords
                  ? {
                      position: "fixed",
                      top: coords.top,
                      left: coords.left,
                    }
                  : {
                      position: "fixed",
                      top: 0,
                      left: 0,
                      visibility: "hidden",
                    }
              }
              className="z-[300] w-[min(100vw-2rem,22rem)] overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas text-ds-ink shadow-[0_8px_28px_rgba(0,0,0,0.14)]"
            >
              <div className="flex items-center justify-between border-b border-ds-hairline px-4 py-3">
                <Text variant="caption-strong">Alertas</Text>
                {unresolved > 0 ? (
                  <Badge tone="primary">{unresolved} novas</Badge>
                ) : (
                  <Badge tone="neutral">Em dia</Badge>
                )}
              </div>

              <ul className="max-h-72 overflow-y-auto py-1">
                {items.length === 0 ? (
                  <li className="px-4 py-6 text-center">
                    <Text variant="caption" tone="muted-80">
                      Nenhuma notificação
                    </Text>
                  </li>
                ) : (
                  items.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="menuitem"
                        className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left text-ds-ink transition-colors hover:bg-ds-surface-pearl"
                        onClick={() => {
                          onSelectItem?.(item.id);
                          setOpen(false);
                          onViewAll?.();
                        }}
                      >
                        <span
                          className={cn(
                            "mt-1.5 size-2 shrink-0 rounded-full",
                            item.read ? "bg-ds-hairline" : "bg-ds-primary",
                          )}
                          aria-hidden
                        />
                        <span className="min-w-0 flex-1">
                          <Text
                            variant="caption"
                            className={cn(
                              "block text-ds-ink",
                              !item.read && "font-semibold",
                            )}
                          >
                            {item.text}
                          </Text>
                          {item.timeLabel ? (
                            <Text
                              variant="fine-print"
                              tone="muted-48"
                              className="mt-1 block"
                            >
                              {item.timeLabel}
                            </Text>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>

              {onViewAll ? (
                <div className="border-t border-ds-hairline p-2">
                  <Button
                    variant="pearl"
                    className="w-full cursor-pointer"
                    onClick={() => {
                      setOpen(false);
                      onViewAll();
                    }}
                  >
                    Ver todas
                  </Button>
                </div>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
