import { Fragment } from "react";
import { Icon } from "@/components/Icon";

const MAX_STARS = 5;

export type RatingStarsProps = {
  /** Estrelas preenchidas (0 a 5). */
  value: number;
  /** Contagem de avaliações mostrada ao lado, ex.: `(87)`. */
  count?: string;
  className?: string;
  iconClassName?: string;
  /** `inline` = texto corrido (tabelas); `flex` = estrelas e contagem com `gap-1.25` (cartões); `row` = cada estrela um item com `gap-1` (vendedores, visualizações). */
  layout?: "inline" | "flex" | "row";
};

/**
 * Estrelas de avaliação: preenchidas em `warning`, vazias só com contorno.
 * Os espaços entre os ícones reproduzem o markup do Spark (ícones inline separados por espaço).
 */
export function RatingStars({ value, count, className = "", iconClassName = "size-3.5", layout = "inline" }: RatingStarsProps) {
  const filled = Math.max(0, Math.min(MAX_STARS, Math.floor(value)));
  const stars = (
    <span className="text-ds-warning">
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <Icon name={index < filled ? "tabler:star-filled" : "tabler:star"} className={`inline ${iconClassName}`} />
        </Fragment>
      ))}
    </span>
  );
  const label = `${value} out of ${MAX_STARS} stars`;

  if (layout === "row") {
    return (
      <span className={`flex items-center gap-1 ${className}`} role="img" aria-label={label}>
        {Array.from({ length: MAX_STARS }, (_, index) => (
          <Icon key={index} name={index < filled ? "tabler:star-filled" : "tabler:star"} className={`text-ds-warning ${iconClassName}`} />
        ))}
        {count ? <span className="ms-1.25 font-semibold">{count}</span> : null}
      </span>
    );
  }
  if (layout === "flex") {
    return (
      <span className={`flex items-center gap-1.25 ${className}`} role="img" aria-label={label}>
        {stars}
        {count ? <span className="font-semibold">{count}</span> : null}
      </span>
    );
  }
  return (
    <span className={`inline ${className}`} role="img" aria-label={label}>
      {stars}
      {count ? (
        <>
          {" "}
          <span className="ms-1.5 font-semibold">{count}</span>
        </>
      ) : null}
    </span>
  );
}
