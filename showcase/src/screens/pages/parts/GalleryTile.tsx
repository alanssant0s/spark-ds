import { Badge, Button, cn } from "@ds";
import { Icon } from "@/components/Icon";
import { GALLERY_CATEGORY_LABEL, type GalleryItem } from "@/data/pages/gallery";
import { SOFT_BG, TEXT_COLOR } from "./tones";

export type GalleryPlaceholderProps = {
  item: GalleryItem;
  className?: string;
};

/** Foto substituta: bloco de cor do DS com a proporção definida em `item.aspect`. */
export function GalleryPlaceholder({ item, className }: GalleryPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${GALLERY_CATEGORY_LABEL[item.category]} sample ${item.id}`}
      className={cn(
        "flex w-full items-center justify-center",
        item.aspect,
        SOFT_BG[item.tone],
        TEXT_COLOR[item.tone],
        className,
      )}
    >
      <Icon name="tabler:photo" className="size-1/5 opacity-60" />
    </div>
  );
}

export type GalleryTileProps = {
  item: GalleryItem;
  onView: (item: GalleryItem) => void;
};

/** Cartão da galeria; ao passar o mouse ou focar mostra a categoria e o botão "View". */
export function GalleryTile({ item, onView }: GalleryTileProps) {
  const label = GALLERY_CATEGORY_LABEL[item.category];
  return (
    <div className="group relative overflow-hidden rounded-ds-md">
      <GalleryPlaceholder item={item} className="rounded-ds-md" />
      <div className="absolute inset-0 flex items-center justify-center bg-ds-surface-black/60 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
        <Badge tone="neutral" className="absolute start-6 top-6 z-40 bg-ds-surface-black text-ds-on-primary">
          {label}
        </Badge>
        <Button size="sm" aria-label={`View ${label} image ${item.id}`} onClick={() => onView(item)}>
          View
        </Button>
      </div>
    </div>
  );
}
