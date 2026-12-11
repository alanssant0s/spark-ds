import type { ReactNode } from "react";
import { Card } from "@ds";
import { CatalogFooter } from "./CatalogFooter";
import { CatalogTable } from "./CatalogTable";
import { CatalogToolbar } from "./CatalogToolbar";
import type { CatalogConfig } from "./types";
import { useProductCatalog } from "./useProductCatalog";

export interface CatalogCardProps {
  title: string;
  /** Texto de apoio acima da barra de ferramentas (instruções do original). */
  description?: ReactNode;
  config: CatalogConfig;
}

/** Cartão completo da página "Custom": título, descrição, barra de ferramentas, tabela e rodapé. */
export function CatalogCard({ title, description, config }: CatalogCardProps) {
  const catalog = useProductCatalog(config);

  return (
    <Card title={title} flush>
      {description ? (
        <div className="px-5 py-3.75 font-ds-text text-ds-body text-ds-ink-muted-48">{description}</div>
      ) : null}
      <div>
        <CatalogToolbar catalog={catalog} config={config} />
        <CatalogTable catalog={catalog} config={config} />
        {config.pageSize !== undefined ? <CatalogFooter catalog={catalog} showInfo={config.paginationInfo} /> : null}
      </div>
    </Card>
  );
}
