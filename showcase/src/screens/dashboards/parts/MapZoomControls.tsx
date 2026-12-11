import { IconButton } from "@ds";
import { Icon } from "@/components/Icon";

/** Botões de zoom sobrepostos ao canto do mapa. */
export function MapZoomControls() {
  return (
    <div className="absolute start-0 top-0 z-10 flex flex-col gap-1">
      <IconButton label="Zoom in" bordered className="bg-ds-canvas">
        <Icon name="tabler:plus" />
      </IconButton>
      <IconButton label="Zoom out" bordered className="bg-ds-canvas">
        <Icon name="tabler:minus" />
      </IconButton>
    </div>
  );
}
