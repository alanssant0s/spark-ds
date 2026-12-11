import { ImagePlaceholder } from "./ImagePlaceholder";

export type ThumbProps = {
  /** Foto real; sem ela cai no placeholder colorido. */
  src?: string;
  /** Nome do item: `alt` da imagem e semente do placeholder. */
  name: string;
  /** Dimensões e raio, ex.: `size-9 rounded`. */
  className?: string;
  iconClassName?: string;
};

/** Miniatura de produto, vendedor ou loja: usa a foto do tema quando existe e o placeholder caso contrário. */
export function Thumb({ src, name, className = "size-9 rounded", iconClassName }: ThumbProps) {
  if (!src) return <ImagePlaceholder seed={name} className={className} iconClassName={iconClassName} />;
  return <img src={src} alt={name} className={`shrink-0 object-cover ${className}`} />;
}
