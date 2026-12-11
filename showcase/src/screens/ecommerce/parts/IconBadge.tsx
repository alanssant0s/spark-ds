import type { Tone } from "@/data/ecommerce/types";
import { Icon } from "@/components/Icon";
import { TONE_SOFT, TONE_SOLID } from "./tones";

export type IconBadgeProps = {
  icon: string;
  tone: Tone;
  /** `solid` = círculo cheio com ícone claro; `soft` = fundo suave. */
  variant?: "solid" | "soft";
  className?: string;
  /** Tamanho do glifo dentro do círculo. */
  iconClassName?: string;
};

/** Círculo com ícone usado nos cartões de indicadores. */
export function IconBadge({ icon, tone, variant = "solid", className = "size-9", iconClassName = "size-5" }: IconBadgeProps) {
  const palette = variant === "solid" ? TONE_SOLID[tone] : TONE_SOFT[tone];
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full ${palette} ${className}`}>
      <Icon name={icon} className={iconClassName} />
    </span>
  );
}
