import type { TreeNodeData } from "@/data/plugins/treeView";

export type DropWhere = "before" | "after" | "inside";

export type FlatNode = { node: TreeNodeData; depth: number; parentId: string | null };

export function findNode(nodes: TreeNodeData[], id: string): TreeNodeData | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = node.children ? findNode(node.children, id) : undefined;
    if (found) return found;
  }
  return undefined;
}

/** Achata apenas os nós visíveis (pais abertos), na ordem de exibição. */
export function flattenVisible(
  nodes: TreeNodeData[],
  openIds: ReadonlySet<string>,
  depth = 0,
  parentId: string | null = null,
): FlatNode[] {
  return nodes.flatMap((node) => {
    const self: FlatNode = { node, depth, parentId };
    const isOpen = Boolean(node.children?.length) && openIds.has(node.id);
    return isOpen ? [self, ...flattenVisible(node.children ?? [], openIds, depth + 1, node.id)] : [self];
  });
}

/** Ids das folhas (sem filhos) sob um nó; o próprio nó se for folha. */
export function leafIds(node: TreeNodeData): string[] {
  return node.children?.length ? node.children.flatMap(leafIds) : [node.id];
}

export function collectIds(nodes: TreeNodeData[], pick: (node: TreeNodeData) => boolean): string[] {
  return nodes.flatMap((node) => [
    ...(pick(node) ? [node.id] : []),
    ...(node.children ? collectIds(node.children, pick) : []),
  ]);
}

function isSelfOrDescendant(root: TreeNodeData, id: string): boolean {
  return root.id === id || (root.children ?? []).some((child) => isSelfOrDescendant(child, id));
}

export function removeNode(nodes: TreeNodeData[], id: string): TreeNodeData[] {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) => (node.children ? { ...node, children: removeNode(node.children, id) } : node));
}

function insertRelative(nodes: TreeNodeData[], targetId: string, moved: TreeNodeData, where: DropWhere): TreeNodeData[] {
  return nodes.flatMap((node) => {
    if (node.id !== targetId) {
      return [node.children ? { ...node, children: insertRelative(node.children, targetId, moved, where) } : node];
    }
    if (where === "before") return [moved, node];
    if (where === "after") return [node, moved];
    return [{ ...node, children: [...(node.children ?? []), moved] }];
  });
}

/** Move `dragId` para `targetId`; ignora soltar um nó dentro de si mesmo. */
export function moveTreeNode(nodes: TreeNodeData[], dragId: string, targetId: string, where: DropWhere): TreeNodeData[] {
  const dragged = findNode(nodes, dragId);
  if (!dragged || isSelfOrDescendant(dragged, targetId)) return nodes;
  return insertRelative(removeNode(nodes, dragId), targetId, dragged, where);
}

export function addChild(nodes: TreeNodeData[], parentId: string, child: TreeNodeData): TreeNodeData[] {
  return nodes.map((node) => {
    if (node.id === parentId) return { ...node, children: [...(node.children ?? []), child] };
    return node.children ? { ...node, children: addChild(node.children, parentId, child) } : node;
  });
}

export function renameNode(nodes: TreeNodeData[], id: string, label: string): TreeNodeData[] {
  return nodes.map((node) => {
    if (node.id === id) return { ...node, label };
    return node.children ? { ...node, children: renameNode(node.children, id, label) } : node;
  });
}

/** Clona o nó (e filhos) com ids novos para colar/copiar. */
export function cloneWithIds(node: TreeNodeData, nextId: () => string): TreeNodeData {
  return {
    ...node,
    id: nextId(),
    selected: false,
    children: node.children?.map((child) => cloneWithIds(child, nextId)),
  };
}
