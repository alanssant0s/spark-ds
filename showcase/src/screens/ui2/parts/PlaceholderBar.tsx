import { cn } from "@ds/lib/cn";
import { Skeleton } from "@ds";
import type { Tone } from "./tones";

/** Cores do placeholder: `!` vence as classes padrão do `Skeleton` do DS. */
const barToneClass: Record<Tone | "default", string> = {
  default: "bg-ds-ink-muted-48!",
  primary: "bg-ds-primary/60!",
  secondary: "bg-ds-secondary/60!",
  success: "bg-ds-success/60!",
  danger: "bg-ds-danger/60!",
  warning: "bg-ds-warning/60!",
  info: "bg-ds-info/60!",
  light: "bg-ds-surface-pearl/60!",
  dark: "bg-ds-surface-tile-3/60!",
};

export type PlaceholderBarProps = {
  /** Tailwind de altura (`h-3.5`) e largura/coluna. */
  className?: string;
  tone?: Tone | "default";
  /** Pulso do `Skeleton`; desligado por padrão, como `.placeholder` do Bootstrap. */
  pulse?: boolean;
  /** Usa o cinza claro (`default-300`) dos cartões "carregando". */
  soft?: boolean;
};

/** Barra cinza que representa conteúdo carregando (`Skeleton` sem cantos). */
export function PlaceholderBar({ className, tone = "default", pulse = false, soft = false }: PlaceholderBarProps) {
  return (
    <Skeleton
      className={cn(
        "block cursor-wait rounded-none!",
        soft ? "bg-ds-hairline!" : barToneClass[tone],
        !pulse && "animate-none!",
        className,
      )}
    />
  );
}
