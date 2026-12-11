import { createContext, type ReactNode } from "react";

/** Padrão de `UiCard.collapsible`: algumas páginas do Paces não têm o botão de recolher nos cartões. */
export const CollapsibleCardsContext = createContext(true);

/** Desliga o botão de recolher em todos os `UiCard` filhos (utilities, modals). */
export function StaticCards({ children }: { children: ReactNode }) {
  return <CollapsibleCardsContext.Provider value={false}>{children}</CollapsibleCardsContext.Provider>;
}
