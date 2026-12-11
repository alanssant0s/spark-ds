import type { ReactNode } from "react";
import { Card } from "@ds";
import type { LeafletCardCopy } from "@/data/plugins/leafletMaps";

/** Moldura dos cartões Leaflet: título + descrição + mapa. */
export function LeafletCard({ copy, children }: { copy: LeafletCardCopy; children: ReactNode }) {
  return (
    <Card title={copy.title} description={copy.description}>
      {children}
    </Card>
  );
}
