import { cn } from "@ds/lib/cn";
import type { AvatarSize } from "../../../data/ui/images";
import type { Tone } from "../../../data/ui/tones";
import { PersonPlaceholder } from "./PhotoPlaceholder";
import { toneSoft, toneSolid } from "./tones";

/** Contagem de grupo (`9+`) em avatares deste tamanho ou maiores usa texto maior. */
const LARGE_LABEL_MIN_SIZE: AvatarSize = 12;

const sizeClass: Record<AvatarSize, string> = {
  6: "size-6",
  8: "size-8",
  9: "size-9",
  11: "size-11",
  12: "size-12",
};

export type AvatarProps = {
  size: AvatarSize;
  rounded?: boolean;
  /** Avatar de um grupo empilhado: iniciais suaves ficam em `font-semibold`. */
  stacked?: boolean;
  className?: string;
} & (
  | { kind: "photo"; seed: number }
  | { kind: "solid" | "soft"; tone: Tone; label: string }
);

/** Avatar: foto (placeholder), iniciais sólidas ou iniciais suaves. */
export function Avatar(props: AvatarProps) {
  const { size, rounded = true, stacked = false, className } = props;
  const shape = rounded ? "rounded-full" : "rounded-ds-sm";
  const base = cn(sizeClass[size], shape, "transform duration-300 hover:-translate-y-0.5", className);

  if (props.kind === "photo") return <PersonPlaceholder seed={props.seed} className={base} />;

  const toneClass = props.kind === "solid" ? toneSolid[props.tone] : toneSoft[props.tone];
  return (
    <div
      className={cn(
        base,
        "flex items-center justify-center",
        stacked && props.kind === "soft" ? "font-semibold" : "font-medium",
        toneClass,
        stacked && props.label.length > 1 && size >= LARGE_LABEL_MIN_SIZE && "text-lg",
      )}
    >
      {props.label}
    </div>
  );
}
