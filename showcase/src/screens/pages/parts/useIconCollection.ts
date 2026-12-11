import { addCollection, type IconifyJSON } from "@iconify/react";
import { useEffect, useState } from "react";

type CollectionModule = { default: IconifyJSON };
type CollectionLoader = () => Promise<CollectionModule>;

const pending = new Map<string, Promise<IconifyJSON>>();

/** Carrega e registra (uma vez) um conjunto Iconify grande, fora do bundle inicial. */
export function loadIconCollection(key: string, loader: CollectionLoader): Promise<IconifyJSON> {
  const cached = pending.get(key);
  if (cached) return cached;
  const promise = loader().then((module) => {
    addCollection(module.default);
    return module.default;
  });
  pending.set(key, promise);
  return promise;
}

/** Devolve o JSON do conjunto quando pronto (ou `null` enquanto carrega). */
export function useIconCollection(key: string, loader: CollectionLoader): IconifyJSON | null {
  const [collection, setCollection] = useState<IconifyJSON | null>(null);

  useEffect(() => {
    let active = true;
    void loadIconCollection(key, loader).then((json) => {
      if (active) setCollection(json);
    });
    return () => {
      active = false;
    };
  }, [key, loader]);

  return collection;
}
