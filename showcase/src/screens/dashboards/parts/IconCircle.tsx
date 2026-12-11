import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { SOFT_BG, SOLID_BG, type Tone } from "./tones";

export type IconCircleSize = "sm" | "md" | "lg";

const SIZE_CLASS: Record<IconCircleSize, string> = {
  sm: "size-8 text-lg",
  md: "size-9 text-xl",
  lg: "size-12 text-2xl",
};

export type IconCircleProps = {
  icon: string;
  tone?: Tone;
  /** `soft` = fundo a 15%, `solid` = fundo cheio com ícone branco. */
  appearance?: "soft" | "solid";
  size?: IconCircleSize;
  className?: string;
};

/** Círculo com ícone, usado nos KPIs e nos ícones de linha do Paces. */
export function IconCircle({ icon, tone = "primary", appearance = "soft", size = "md", className }: IconCircleProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        SIZE_CLASS[size],
        appearance === "soft" ? SOFT_BG[tone] : SOLID_BG[tone],
        className,
      )}
    >
      <Icon name={icon} />
    </span>
  );
}
