import type { PricingTier, SearchResult, ToolType } from "@/data/pages/searchResults";

export type SearchCriteria = {
  query: string;
  toolType: ToolType | "";
  pricing: PricingTier | "";
};

const WORD_SPLITTER = /\s+/;

function haystackOf(result: SearchResult): string {
  const summary = result.summary.map((part) => part.text).join("");
  return `${result.title} ${summary} ${result.author}`.toLowerCase();
}

/**
 * Filtra por qualquer palavra da busca (OU), por tipo de ferramenta e por plano.
 * Busca vazia não restringe o texto.
 */
export function filterSearchResults(results: readonly SearchResult[], criteria: SearchCriteria): SearchResult[] {
  const words = criteria.query.toLowerCase().split(WORD_SPLITTER).filter(Boolean);
  return results.filter((result) => {
    if (criteria.toolType && result.toolType !== criteria.toolType) return false;
    if (criteria.pricing && result.pricing !== criteria.pricing) return false;
    if (words.length === 0) return true;
    const haystack = haystackOf(result);
    return words.some((word) => haystack.includes(word));
  });
}
