import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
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

export function NotificationsMenu({
  items,
  unreadCount,
  onViewAll,
  onSelectItem,
  className,
}: NotificationsMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const unresolved =
    unreadCount ?? items.filter((item) => item.read !== true).length;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-ds-pill border border-ds-hairline bg-ds-canvas text-ds-ink transition-colors hover:bg-ds-surface-pearl"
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

      {open ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-50 mt-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas shadow-ds-product"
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
                    className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-ds-surface-pearl"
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
                        className={cn("block", !item.read && "font-semibold")}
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
        </div>
      ) : null}
    </div>
  );
}
