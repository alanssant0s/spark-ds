/** Offset entre "A" ASCII e o indicador regional Unicode "🇦" (base dos emojis de bandeira). */
const REGIONAL_INDICATOR_OFFSET = 0x1f1e6 - "A".charCodeAt(0);

/** Converte um código ISO alpha-2 ("us") em emoji de bandeira, sem imagens externas. */
function flagEmoji(isoCode: string): string {
  return [...isoCode.toUpperCase()]
    .map((char) => String.fromCodePoint(char.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET))
    .join("");
}

/** Chip de país: bandeira + sigla em negrito sobre fundo claro. */
export function CountryChip({ label, isoCode }: { label: string; isoCode: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-ds-sm bg-ds-surface-pearl px-1.5 py-1 font-ds-text text-ds-fine-print font-bold text-ds-ink">
      <span aria-hidden>{flagEmoji(isoCode)}</span>
      {label}
    </span>
  );
}
