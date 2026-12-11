import type { AnchorHTMLAttributes, MouseEvent } from "react";

/**
 * `<a href="#">` dos exemplos do Spark. O showcase usa hash routing,
 * então o clique não pode mudar o hash (senão a tela troca de rota).
 */
export function PlaceholderLink({ onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClick?.(event);
  };
  return <a href="#" onClick={handleClick} {...rest} />;
}
