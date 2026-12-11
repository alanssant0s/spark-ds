import { NAV_TREE, type NavNode } from "./navTree";
import type { RouteDefinition, RouteMap } from "./types";

/**
 * Junta o `routes.ts` de cada família em `screens/<família>/`.
 * Famílias não editam o mesmo arquivo, então não há conflito de merge.
 */
const familyModules = import.meta.glob<{ routes: RouteMap }>("@/screens/*/routes.ts", {
  eager: true,
});

export const ROUTES: RouteMap = Object.assign(
  {},
  ...Object.values(familyModules).map((module) => module.routes),
);

/** Página exibida quando o hash está vazio (landing page do tema). */
export const HOME_SLUG = "landing";
/** Primeira tela do app (dashboard); destino de hashes inválidos e do botão "Live demo". */
export const DEFAULT_SLUG = "index";
export const PACES_ORIGIN = "https://themes.coderthemes.com/paces/tailwind";

export type PageInfo = {
  slug: string;
  title: string;
  /** Trilha da sidebar sem a seção, ex.: `["Ecommerce", "Products", "Products Grid"]`. */
  trail: string[];
  sectionTitle: string;
};

const pageIndex = new Map<string, PageInfo>();

function indexNodes(nodes: NavNode[], sectionTitle: string, parents: string[]): void {
  for (const node of nodes) {
    const trail = [...parents, node.label];
    if (node.slug) {
      pageIndex.set(node.slug, { slug: node.slug, title: node.label, trail, sectionTitle });
    }
    if (node.children) indexNodes(node.children, sectionTitle, trail);
  }
}

for (const section of NAV_TREE) indexNodes(section.items, section.title, []);

export const PAGE_SLUGS: string[] = [...pageIndex.keys()];

export function getPageInfo(slug: string): PageInfo | undefined {
  return pageIndex.get(slug);
}

export function getRoute(slug: string): RouteDefinition | undefined {
  return ROUTES[slug];
}

/** URL da página original no site do Paces. */
export function getSourceUrl(slug: string): string {
  return `${PACES_ORIGIN}/${slug}.html`;
}

export function isKnownSlug(slug: string): boolean {
  return pageIndex.has(slug) || slug in ROUTES;
}
