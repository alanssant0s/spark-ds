import type { WorkTone } from "@/data/work/types";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { TONE_SOLID } from "./tones";

export type IconTileProps = {
  icon: string;
  /** Sem tom, usa o fundo neutro com ícone suave (listas). */
  tone?: WorkTone;
  className?: string;
};

/** Quadrado arredondado com ícone: capa dos projetos nas listas e cartões. */
export function IconTile({ icon, tone, className }: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-ds-xs",
        tone ? TONE_SOLID[tone] : "bg-ds-surface-pearl text-ds-ink-muted-48",
        className,
      )}
    >
      <Icon name={icon} className="size-1/2" />
    </span>
  );
}
