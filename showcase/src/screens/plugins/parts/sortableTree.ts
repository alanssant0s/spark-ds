import type { SortableNode } from "@/data/plugins/sortable";

export type DropPosition = "before" | "after";

/** Procura um nó pelo id em toda a árvore. */
export function findNode(nodes: SortableNode[], id: string): SortableNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = node.children ? findNode(node.children, id) : undefined;
    if (found) return found;
  }
  return undefined;
}

/** `true` quando `id` é o próprio nó ou descende dele (impede soltar um pai dentro do filho). */
export function isSelfOrDescendant(root: SortableNode, id: string): boolean {
  return root.id === id || (root.children ?? []).some((child) => isSelfOrDescendant(child, id));
}

function removeNode(nodes: SortableNode[], id: string): SortableNode[] {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => (node.children ? { ...node, children: removeNode(node.children, id) } : node));
}

function insertNode(
  nodes: SortableNode[],
  targetId: string,
  moved: SortableNode,
  position: DropPosition,
): SortableNode[] {
  const result: SortableNode[] = [];
  for (const node of nodes) {
    if (node.id === targetId) {
      if (position === "before") result.push(moved, node);
      else result.push(node, moved);
    } else {
      result.push(
        node.children ? { ...node, children: insertNode(node.children, targetId, moved, position) } : node,
      );
    }
  }
  return result;
}

/** Move `dragId` para antes/depois de `targetId`, mantendo os filhos do nó movido. */
export function moveNode(
  nodes: SortableNode[],
  dragId: string,
  targetId: string,
  position: DropPosition,
): SortableNode[] {
  if (dragId === targetId) return nodes;
  const dragged = findNode(nodes, dragId);
  if (!dragged || isSelfOrDescendant(dragged, targetId)) return nodes;
  return insertNode(removeNode(nodes, dragId), targetId, dragged, position);
}

/** Troca o nó com o irmão adjacente (`-1` sobe, `1` desce). Usado pelos botões de teclado. */
export function shiftNode(nodes: SortableNode[], id: string, offset: -1 | 1): SortableNode[] {
  const index = nodes.findIndex((node) => node.id === id);
  if (index >= 0) {
    const target = index + offset;
    if (target < 0 || target >= nodes.length) return nodes;
    const next = [...nodes];
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  }
  return nodes.map((node) =>
    node.children ? { ...node, children: shiftNode(node.children, id, offset) } : node,
  );
}
