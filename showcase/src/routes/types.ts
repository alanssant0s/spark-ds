import type { ComponentType } from "react";
import type { AppShellVariant, DsNavLayout, DsTheme } from "@ds";

/**
 * `shell` renderiza dentro do AppShell; `bare` ocupa a tela toda (auth, erros) com atalhos para
 * voltar ao menu; `standalone` ocupa a tela toda sem nenhum atalho (landing page).
 */
export type RouteLayout = "shell" | "bare" | "standalone";

/** Opções do AppShell para páginas de demonstração de layout (sidebar compacta, topbar escura...). */
export type RouteShellOptions = {
  theme?: DsTheme;
  navLayout?: DsNavLayout;
  defaultSidebarCollapsed?: boolean;
  /** Cores, largura e tamanho da sidebar (páginas `layouts-*`). */
  variant?: AppShellVariant;
};

export type RouteDefinition = {
  /** Import dinâmico da tela (code splitting por rota). */
  load: () => Promise<{ default: ComponentType }>;
  layout?: RouteLayout;
  shell?: RouteShellOptions;
  /** Substitui o título derivado da sidebar. */
  title?: string;
  /** Substitui o breadcrumb derivado da sidebar (sem o item inicial "Paces"). */
  breadcrumb?: string[];
};

/** Mapa `slug → rota`. Cada família de telas exporta um desses em `screens/<família>/routes.ts`. */
export type RouteMap = Record<string, RouteDefinition>;
