const TRAILING_DIGITS = /(\d+)$/;

/** Próximo id sequencial (`#EXP-1033` → `#EXP-1034`), mantendo prefixo e largura. */
export function nextSequentialId(fallbackPrefix: string, existing: string[]): string {
  let max = 0;
  let width = 0;
  let prefix = fallbackPrefix;
  for (const id of existing) {
    const match = TRAILING_DIGITS.exec(id);
    if (!match) continue;
    const value = Number(match[1]);
    if (value >= max) {
      max = value;
      width = match[1].length;
      prefix = id.slice(0, match.index);
    }
  }
  return `${prefix}${String(max + 1).padStart(width, "0")}`;
}

const PAD = 2;

/** `Date` → `yyyy-mm-ddThh:mm:ss` local (para os campos novos criados em eventos). */
export function toLocalIso(date: Date): string {
  const part = (value: number) => String(value).padStart(PAD, "0");
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}T${part(date.getHours())}:${part(date.getMinutes())}:${part(date.getSeconds())}`;
}

/** `Date` → `yyyy-mm-dd` local. */
export function toLocalDate(date: Date): string {
  return toLocalIso(date).slice(0, "yyyy-mm-dd".length);
}
