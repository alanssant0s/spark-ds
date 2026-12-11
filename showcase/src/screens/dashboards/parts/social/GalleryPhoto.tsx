import { cn } from "@ds/lib/cn";

/** Fotos da galeria do Spark copiadas para `public/images/gallery`. */
export type GalleryPhotoId = 2 | 3 | 5 | 7 | 8 | 10 | 12;

export type GalleryPhotoProps = {
  id: GalleryPhotoId;
  alt?: string;
  className?: string;
};

const GALLERY_BASE = `${import.meta.env.BASE_URL}images/gallery`;

/** Foto com `object-cover`; o tamanho vem do `className` de quem usa. */
export function GalleryPhoto({ id, alt = "", className }: GalleryPhotoProps) {
  return <img src={`${GALLERY_BASE}/${id}.jpg`} alt={alt} loading="lazy" className={cn("w-full object-cover", className)} />;
}
