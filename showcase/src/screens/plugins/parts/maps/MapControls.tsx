import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

const CONTROL_BUTTON =
  "flex size-8 cursor-pointer items-center justify-center bg-ds-canvas text-ds-ink text-lg hover:bg-ds-surface-pearl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:text-ds-ink-muted-48 disabled:hover:bg-ds-canvas";

type ZoomControlProps = {
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
};

/** Botões +/− empilhados (Leaflet/Google). */
export function ZoomControl({ canZoomIn, canZoomOut, onZoomIn, onZoomOut }: ZoomControlProps) {
  return (
    <div className="flex flex-col divide-y divide-ds-hairline overflow-hidden rounded-ds-sm border border-ds-hairline shadow-ds-product">
      <button type="button" aria-label="Zoom in" className={CONTROL_BUTTON} disabled={!canZoomIn} onClick={onZoomIn}>
        <Icon name="tabler:plus" />
      </button>
      <button type="button" aria-label="Zoom out" className={CONTROL_BUTTON} disabled={!canZoomOut} onClick={onZoomOut}>
        <Icon name="tabler:minus" />
      </button>
    </div>
  );
}

type LayerOption = { id: string; label: string };

type LayerControlProps = {
  title?: string;
  baseLayers: LayerOption[];
  activeBase: string;
  onBaseChange: (id: string) => void;
  overlays: LayerOption[];
  activeOverlays: ReadonlySet<string>;
  onOverlayToggle: (id: string) => void;
};

/** Seletor de camadas: base (rádio) e sobreposições (checkbox), como `L.control.layers`. */
export function LayerControl({
  title = "Layers",
  baseLayers,
  activeBase,
  onBaseChange,
  overlays,
  activeOverlays,
  onOverlayToggle,
}: LayerControlProps) {
  return (
    <fieldset className="rounded-ds-sm border border-ds-hairline bg-ds-canvas px-3 py-2 shadow-ds-product">
      <legend className="sr-only">{title}</legend>
      <div className="flex flex-col gap-1 font-ds-text text-ds-caption text-ds-ink">
        {baseLayers.map((layer) => (
          <label key={layer.id} className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="map-base-layer"
              checked={activeBase === layer.id}
              onChange={() => onBaseChange(layer.id)}
              className="accent-ds-primary"
            />
            {layer.label}
          </label>
        ))}
        <hr className="my-1 border-ds-hairline" />
        {overlays.map((layer) => (
          <label key={layer.id} className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={activeOverlays.has(layer.id)}
              onChange={() => onOverlayToggle(layer.id)}
              className="accent-ds-primary"
            />
            {layer.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Painel flutuante (info box, legenda) sobre o mapa. */
export function MapPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-ds-sm border border-ds-hairline bg-ds-canvas/95 px-3 py-2 font-ds-text text-ds-caption text-ds-ink shadow-ds-product", className)}>
      {children}
    </div>
  );
}
