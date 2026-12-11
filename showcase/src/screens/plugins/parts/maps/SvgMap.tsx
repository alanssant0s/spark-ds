import { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import type { WorldBounds } from "./geo";
import { MapMarker, type MapMarkerSpec } from "./MapMarker";
import { ZoomControl } from "./MapControls";
import { useMapViewport, type MapFit } from "./useMapViewport";

type SvgMapProps = {
  world: WorldBounds;
  ariaLabel: string;
  /** Altura do mapa em px. */
  height: number;
  /** Cor de fundo do contêiner (CSS), visível fora do mundo quando `fit="contain"`. */
  background: string;
  /** Cena SVG em coordenadas de mundo (fundo, polígonos, linhas...). */
  children: ReactNode;
  markers?: MapMarkerSpec[];
  fit?: MapFit;
  maxLevel?: number;
  initialLevel?: number;
  zoomPosition?: "top-left" | "bottom-right";
  /** Conteúdo flutuante nos cantos (info card, layer control...). */
  topLeft?: ReactNode;
  topRight?: ReactNode;
  bottomLeft?: ReactNode;
  bottomRight?: ReactNode;
  onMarkerDrag?: (id: string, world: { x: number; y: number }) => void;
  /** Popup aberto inicialmente. */
  initialPopupId?: string;
};

const DEFAULT_MAX_LEVEL = 4;
const KEY_PAN_PX = 40;

const ZOOM_POSITION_CLASS = {
  "top-left": "left-3 top-3",
  "bottom-right": "right-3 bottom-3",
} as const;

/**
 * Mapa SVG sem biblioteca: câmera com zoom +/−, pan por arrasto ou setas do teclado,
 * marcadores HTML com popup e cantos para controles. A cena fica em unidades de mundo.
 */
export function SvgMap({
  world,
  ariaLabel,
  height,
  background,
  children,
  markers = [],
  fit = "cover",
  maxLevel = DEFAULT_MAX_LEVEL,
  initialLevel,
  zoomPosition = "top-left",
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
  onMarkerDrag,
  initialPopupId,
}: SvgMapProps) {
  const viewport = useMapViewport({ world, fit, maxLevel, initialLevel });
  const [openPopupId, setOpenPopupId] = useState<string | null>(initialPopupId ?? null);
  const [panning, setPanning] = useState<{ x: number; y: number } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setPanning({ x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!panning) return;
    viewport.panBy(panning.x - event.clientX, panning.y - event.clientY);
    setPanning({ x: event.clientX, y: event.clientY });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const pans: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_PAN_PX, 0],
      ArrowRight: [KEY_PAN_PX, 0],
      ArrowUp: [0, -KEY_PAN_PX],
      ArrowDown: [0, KEY_PAN_PX],
    };
    const pan = pans[event.key];
    if (pan) {
      event.preventDefault();
      viewport.panBy(pan[0], pan[1]);
    } else if (event.key === "+" || event.key === "=") viewport.zoomIn();
    else if (event.key === "-") viewport.zoomOut();
  };

  return (
    <div
      ref={viewport.containerRef}
      role="application"
      aria-label={ariaLabel}
      tabIndex={0}
      className="relative touch-none overflow-hidden rounded-ds-md border border-ds-hairline select-none focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
      style={{ height, background, cursor: panning ? "grabbing" : "grab" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => setPanning(null)}
      onPointerCancel={() => setPanning(null)}
      onDoubleClick={viewport.zoomIn}
      onKeyDown={handleKeyDown}
    >
      <svg viewBox={viewport.viewBox} className="absolute inset-0 size-full" role="presentation">
        {children}
      </svg>
      {markers.map((marker) => (
        <MapMarker
          key={marker.id}
          marker={marker}
          left={(marker.point.x - viewport.origin.x) * viewport.scale}
          top={(marker.point.y - viewport.origin.y) * viewport.scale}
          popupOpen={openPopupId === marker.id}
          onTogglePopup={() => setOpenPopupId((current) => (current === marker.id ? null : marker.id))}
          onDrag={(clientX, clientY) => onMarkerDrag?.(marker.id, viewport.toWorld(clientX, clientY))}
        />
      ))}
      <div className={`absolute z-20 ${ZOOM_POSITION_CLASS[zoomPosition]}`} onPointerDown={(event) => event.stopPropagation()} onDoubleClick={(event) => event.stopPropagation()}>
        <ZoomControl
          canZoomIn={viewport.level < viewport.maxLevel}
          canZoomOut={viewport.level > 0}
          onZoomIn={viewport.zoomIn}
          onZoomOut={viewport.zoomOut}
        />
      </div>
      {topLeft ? <div className="absolute top-3 left-3 z-20 max-w-[70%]" onPointerDown={(event) => event.stopPropagation()}>{topLeft}</div> : null}
      {topRight ? <div className="absolute top-3 right-3 z-20" onPointerDown={(event) => event.stopPropagation()}>{topRight}</div> : null}
      {bottomLeft ? <div className="absolute bottom-3 left-3 z-20" onPointerDown={(event) => event.stopPropagation()}>{bottomLeft}</div> : null}
      {bottomRight ? <div className="absolute right-3 bottom-3 z-20" onPointerDown={(event) => event.stopPropagation()}>{bottomRight}</div> : null}
    </div>
  );
}
