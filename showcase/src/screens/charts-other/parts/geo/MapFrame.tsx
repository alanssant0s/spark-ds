import { useCallback, useState, type MouseEvent, type ReactNode } from "react";

type TooltipState = { x: number; y: number; content: ReactNode };

export type MapTooltipApi = {
  show: (event: MouseEvent<Element>, content: ReactNode) => void;
  hide: () => void;
};

type MapFrameProps = {
  className?: string;
  children: (tooltip: MapTooltipApi) => ReactNode;
};

const TOOLTIP_OFFSET = 12;

/** Altura dos mapas no tema Paces (px); o SVG escala dentro dela mantendo a proporção. */
export const MAP_HEIGHT_PX = 400;

/** Contêiner de mapas SVG com tooltip flutuante que segue o cursor (o `tooltip` do ECharts). */
export function MapFrame({ className, children }: MapFrameProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const show = useCallback((event: MouseEvent<Element>, content: ReactNode) => {
    const frame = event.currentTarget.closest("[data-map-frame]");
    const bounds = frame?.getBoundingClientRect();
    if (!bounds) return;
    setTooltip({ x: event.clientX - bounds.left + TOOLTIP_OFFSET, y: event.clientY - bounds.top + TOOLTIP_OFFSET, content });
  }, []);
  const hide = useCallback(() => setTooltip(null), []);

  return (
    <div data-map-frame className={`relative ${className ?? ""}`} onMouseLeave={hide}>
      {children({ show, hide })}
      {tooltip ? (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 whitespace-nowrap rounded-ds-sm border border-ds-hairline bg-ds-canvas px-2.5 py-1.5 font-ds-text text-ds-caption text-ds-ink shadow-md"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.content}
        </div>
      ) : null}
    </div>
  );
}
