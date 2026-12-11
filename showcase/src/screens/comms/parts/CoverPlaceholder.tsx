import type { ReactNode } from "react";
import type { AvatarTone } from "@/data/comms/people";

const GRADIENT_CLASS: Record<AvatarTone, string> = {
  primary: "from-ds-primary to-ds-surface-black",
  secondary: "from-ds-secondary to-ds-surface-black",
  info: "from-ds-info to-ds-surface-black",
  success: "from-ds-success to-ds-surface-black",
  warning: "from-ds-warning to-ds-surface-black",
  danger: "from-ds-danger to-ds-surface-black",
  dark: "from-ds-ink-muted-80 to-ds-surface-black",
};

export type CoverPlaceholderProps = {
  tone: AvatarTone;
  /** Texto alternativo (a capa é só um bloco de cor no lugar da foto do tema). */
  label: string;
  className?: string;
  children?: ReactNode;
};

/** Placeholder de imagem por token: gradiente da cor do tema até preto (no lugar de fotos remotas). */
export function CoverPlaceholder({ tone, label, className, children }: CoverPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={["relative size-full bg-linear-to-br", GRADIENT_CLASS[tone], className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}
