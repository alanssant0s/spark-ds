/** Cores de fundo disponíveis para o avatar de iniciais (mapeadas para tokens `ds-*`). */
export type AvatarTone = "primary" | "secondary" | "info" | "success" | "warning" | "danger" | "dark";

/** Usuário logado nas telas do tema (saudação do AI, perfil do feed social). */
export const CURRENT_USER_NAME = "Miguel Alves";

const AVATAR_TONE_CYCLE: readonly AvatarTone[] = [
  "primary",
  "secondary",
  "info",
  "success",
  "warning",
  "danger",
  "dark",
];

/** Hash de nome estável: o mesmo nome sempre gera a mesma cor, sem depender de ordem ou de sorteio. */
export function toneForName(name: string): AvatarTone {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return AVATAR_TONE_CYCLE[hash % AVATAR_TONE_CYCLE.length];
}

/** Iniciais (até duas letras) usadas pelo avatar. */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
