import { Card, type CardProps } from "@ds";

/** Cartão de catálogo da Base UI: título, texto curto e exemplos. É o `Card` do DS. */
export function CatalogCard(props: CardProps) {
  return <Card {...props} />;
}
