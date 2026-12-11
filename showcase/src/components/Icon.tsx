import { Icon as IconifyIcon, addCollection, type IconifyJSON } from "@iconify/react";
import lucide from "@iconify-json/lucide/icons.json";
import remix from "@iconify-json/ri/icons.json";
import tabler from "@iconify-json/tabler/icons.json";
import type { CSSProperties } from "react";

/**
 * Coleções registradas offline, as mesmas famílias que o Paces usa
 * (`tabler--*`, `lucide--*`, `ri--*`). Evita requisição ao Iconify em runtime.
 */
addCollection(tabler as IconifyJSON);
addCollection(lucide as IconifyJSON);
addCollection(remix as IconifyJSON);

export type IconProps = {
  /** Nome Iconify, igual ao do HTML do tema trocando `--` por `:` (ex.: `tabler:menu-4`). */
  name: string;
  /** Tamanho em `em`-friendly CSS; default herda `1em`. */
  className?: string;
  style?: CSSProperties;
};

/** Ícone decorativo. Para botão só de ícone, dê `aria-label` ao botão. */
export function Icon({ name, className, style }: IconProps) {
  return <IconifyIcon icon={name} className={className} style={style} aria-hidden />;
}
