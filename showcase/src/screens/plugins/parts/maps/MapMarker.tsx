import { useRef, type PointerEvent } from "react";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import type { Point } from "./geo";

export type MarkerTone = "primary" | "danger" | "success" | "warning" | "info" | "secondary";

export type MapMarkerSpec = {
  id: string;
  point: Point;
  label: string;
  popup?: { title?: string; body: string };
  tone?: MarkerTone;
  /** Ícone Iconify do pino; padrão `tabler:map-pin-filled`. */
  icon?: string;
  draggable?: boolean;
};

const TONE_CLASS: Record<MarkerTone, string> = {
  primary: "text-ds-primary",
  danger: "text-ds-danger",
  success: "text-ds-success",
  warning: "text-ds-warning",
  info: "text-ds-info",
  secondary: "text-ds-secondary",
};

/** Deslocamento (px) a partir do qual um gesto no pino vira arrasto, não clique. */
const DRAG_THRESHOLD_PX = 3;

type MapMarkerProps = {
  marker: MapMarkerSpec;
  /** Posição em pixels dentro do contêiner do mapa. */
  left: number;
  top: number;
  popupOpen: boolean;
  onTogglePopup: () => void;
  onDrag?: (clientX: number, clientY: number) => void;
};

/** Pino HTML posicionado sobre o SVG, com popup opcional e arrasto por ponteiro. */
export function MapMarker({ marker, left, top, popupOpen, onTogglePopup, onDrag }: MapMarkerProps) {
  const gesture = useRef<{ startX: number; startY: number; moved: boolean } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    gesture.current = { startX: event.clientX, startY: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const current = gesture.current;
    if (!current || !marker.draggable) return;
    if (Math.hypot(event.clientX - current.startX, event.clientY - current.startY) > DRAG_THRESHOLD_PX) current.moved = true;
    if (current.moved) onDrag?.(event.clientX, event.clientY);
  };

  const handlePointerUp = () => {
    const current = gesture.current;
    gesture.current = null;
    if (current && !current.moved) onTogglePopup();
  };

  return (
    <div className="absolute z-10" style={{ left, top }}>
      <button
        type="button"
        aria-label={marker.label}
        aria-expanded={marker.popup ? popupOpen : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onTogglePopup();
          }
        }}
        className={cn(
          "absolute -translate-x-1/2 -translate-y-full text-[2rem] leading-none drop-shadow-md focus-visible:outline-2 focus-visible:outline-ds-primary-focus",
          marker.draggable ? "cursor-grab touch-none active:cursor-grabbing" : "cursor-pointer",
          TONE_CLASS[marker.tone ?? "danger"],
        )}
      >
        <Icon name={marker.icon ?? "tabler:map-pin-filled"} />
      </button>
      {popupOpen && marker.popup ? (
        <div
          role="dialog"
          aria-label={marker.popup.title ?? marker.label}
          className="absolute bottom-10 left-0 min-w-36 max-w-56 -translate-x-1/2 rounded-ds-md border border-ds-hairline bg-ds-canvas px-3 py-2 text-center font-ds-text text-ds-caption text-ds-ink shadow-ds-product"
          onPointerDown={(event) => event.stopPropagation()}
        >
          {marker.popup.title ? <p className="font-semibold">{marker.popup.title}</p> : null}
          <p className="text-ds-ink-muted-80">{marker.popup.body}</p>
        </div>
      ) : null}
    </div>
  );
}
