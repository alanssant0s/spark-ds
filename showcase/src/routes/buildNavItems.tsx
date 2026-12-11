import type { AppNavItem } from "@ds";
import { Icon } from "@/components/Icon";
import { NAV_TREE, type NavNode } from "./navTree";

type BuildArgs = {
  activeSlug: string;
  navigate: (slug: string) => void;
};

/** Id estável de um nó: slug quando é página, senão o caminho de rótulos. */
function nodeId(node: NavNode, path: string): string {
  return node.slug ?? `${path}/${node.label}`;
}

function toNavItem(node: NavNode, path: string, section: string | undefined, args: BuildArgs): AppNavItem {
  const id = nodeId(node, path);
  return {
    id,
    label: node.label,
    section,
    badge: node.badge,
    icon: node.icon ? <Icon name={node.icon} className="size-4.5" /> : undefined,
    active: node.slug !== undefined && node.slug === args.activeSlug,
    onSelect: node.slug ? () => args.navigate(node.slug as string) : undefined,
    children: node.children?.map((child) => toNavItem(child, id, undefined, args)),
  };
}

/** Converte a árvore do Spark nos itens do AppShell, preservando seções e subníveis. */
export function buildNavItems(args: BuildArgs): AppNavItem[] {
  return NAV_TREE.flatMap((section) =>
    section.items.map((node) => toNavItem(node, section.title, section.title, args)),
  );
}
