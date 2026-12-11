import { useMemo } from "react";
import { ICON_PAGES, type IconSetId } from "@/data/pages/iconPages";
import { ICON_CATALOG_SOURCES, listIconNames } from "./iconCatalogs";
import { IconCatalog } from "./IconCatalog";
import { IconOverview } from "./IconOverview";
import { useIconCollection } from "./useIconCollection";

export type IconSetPageProps = {
  setId: IconSetId;
};

/** Página de um conjunto de ícones: visão geral do Spark + catálogo pesquisável. */
export function IconSetPage({ setId }: IconSetPageProps) {
  const source = ICON_CATALOG_SOURCES[setId];
  const collection = useIconCollection(source.key, source.load);
  const names = useMemo(() => (collection ? listIconNames(collection, source) : []), [collection, source]);

  if (!collection) {
    return <div className="h-40 animate-pulse rounded-ds-lg bg-ds-surface-pearl" aria-busy />;
  }

  return (
    <div className="flex flex-col gap-5">
      <IconOverview content={ICON_PAGES[setId]} />
      <IconCatalog prefix={collection.prefix} names={names} />
    </div>
  );
}
