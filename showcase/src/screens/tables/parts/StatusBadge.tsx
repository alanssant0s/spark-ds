export interface StatusBadgeProps {
  status: string;
}

const BULLISH = "Bullish";

/**
 * Badge de sentimento. "Bullish" é verde; qualquer outro valor é vermelho (como no original).
 * Local porque o `Badge` do DS tem altura mínima maior que a do tema nas células de tabela.
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  const tone = status === BULLISH ? "bg-ds-success/15 text-ds-success" : "bg-ds-danger/15 text-ds-danger";
  return (
    <span
      className={`inline-flex items-center rounded-ds-xs px-[5.25px] py-[1.575px] font-ds-text text-[10.5px] leading-[15.75px] font-semibold ${tone}`}
    >
      {status}
    </span>
  );
}
