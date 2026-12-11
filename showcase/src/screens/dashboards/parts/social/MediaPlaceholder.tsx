import { Icon } from "@/components/Icon";
import type { MediaTile } from "@/data/dashboards/social";
import { GRADIENT_BG } from "../tones";

const ASPECT_CLASS: Record<MediaTile["aspect"], string> = {
  square: "aspect-square",
  wide: "aspect-video",
  video: "aspect-video",
};

/** Substitui fotos/vídeos do original (sem imagens remotas): bloco em degradê com ícone. */
export function MediaPlaceholder({ tile, className = "" }: { tile: Pick<MediaTile, "icon" | "tone" | "aspect">; className?: string }) {
  return (
    <div
      className={`flex w-full items-center justify-center overflow-hidden rounded-ds-sm text-4xl text-white/80 ${ASPECT_CLASS[tile.aspect]} ${GRADIENT_BG[tile.tone]} ${className}`}
      aria-hidden
    >
      <Icon name={tile.icon} />
    </div>
  );
}
