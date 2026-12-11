import { toneForName, initialsOf, type AvatarTone } from "@/data/comms/people";

export type UserAvatarSize = "xs" | "sm" | "md" | "profile" | "lg" | "xl";
export type UserAvatarShape = "full" | "rounded";

export type UserAvatarProps = {
  name: string;
  size?: UserAvatarSize;
  shape?: UserAvatarShape;
  /** Sem `tone`, a cor deriva do nome (estável entre renders e telas). */
  tone?: AvatarTone;
  className?: string;
};

const SIZE_CLASS: Record<UserAvatarSize, string> = {
  xs: "size-6 text-ds-micro-legal",
  sm: "size-8 text-ds-fine-print",
  md: "size-9 text-ds-fine-print",
  profile: "size-10.5 text-ds-body",
  lg: "size-12 text-ds-body",
  xl: "size-16 text-ds-body-strong",
};

const SHAPE_CLASS: Record<UserAvatarShape, string> = {
  full: "rounded-ds-full",
  rounded: "rounded-ds-sm",
};

/** Cores de fundo por tom; strings completas para o Tailwind enxergar as classes. */
export const TONE_BG_CLASS: Record<AvatarTone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  info: "bg-ds-info",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-black",
};

/** Cor de texto/ícone por tom. */
export const TONE_TEXT_CLASS: Record<AvatarTone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  info: "text-ds-info",
  success: "text-ds-success",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  dark: "text-ds-ink",
};

/**
 * Avatar de iniciais com cor por tom. O tema usa fotos; aqui entram
 * iniciais sobre fundo de token (sem imagens remotas).
 */
export function UserAvatar({ name, size = "sm", shape = "full", tone, className }: UserAvatarProps) {
  const resolvedTone = tone ?? toneForName(name);
  return (
    <span
      role="img"
      aria-label={name}
      className={[
        "inline-flex shrink-0 items-center justify-center font-ds-text font-semibold text-ds-on-primary",
        SIZE_CLASS[size],
        SHAPE_CLASS[shape],
        TONE_BG_CLASS[resolvedTone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {initialsOf(name)}
    </span>
  );
}
