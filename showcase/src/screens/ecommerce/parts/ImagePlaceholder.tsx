import type { Tone } from "@/data/ecommerce/types";
import { Icon } from "@/components/Icon";
import { TONE_SOFT } from "./tones";

const PLACEHOLDER_TONES: Tone[] = ["primary", "secondary", "success", "info", "warning", "danger"];

/** Índice estável a partir do texto: o mesmo produto sempre recebe o mesmo tom. */
function toneFor(seed: string): Tone {
  let sum = 0;
  for (let index = 0; index < seed.length; index += 1) sum += seed.charCodeAt(index);
  return PLACEHOLDER_TONES[sum % PLACEHOLDER_TONES.length];
}

export type ImagePlaceholderProps = {
  /** Identifica o item (nome do produto, por exemplo) para escolher o tom. */
  seed: string;
  /** Dimensões e raio, como `size-9 rounded-ds-sm` ou `aspect-square w-full`. */
  className?: string;
  /** Tamanho do ícone central. */
  iconClassName?: string;
};

/** Bloco neutro no lugar de fotos de produto (sem hotlink de imagens). */
export function ImagePlaceholder({ seed, className = "size-9 rounded-ds-sm", iconClassName = "size-1/2" }: ImagePlaceholderProps) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center ${TONE_SOFT[toneFor(seed)]} ${className}`}>
      <Icon name="tabler:photo" className={iconClassName} />
    </span>
  );
}
