import { useMemo, useRef, useState, type DragEvent, type KeyboardEvent, type MouseEvent } from "react";
import type { TreeIconKind, TreeNodeData } from "@/data/plugins/treeView";
import { TreeContextMenu, type TreeMenuAction } from "./tree/TreeContextMenu";
import { TreeRow, type CheckState } from "./tree/TreeRow";
import {
  addChild,
  cloneWithIds,
  collectIds,
  findNode,
  flattenVisible,
  leafIds,
  moveTreeNode,
  removeNode,
  renameNode,
  type DropWhere,
} from "./tree/treeOps";

export type TreeFeatures = {
  checkbox?: boolean;
  wholeRow?: boolean;
  contextMenu?: boolean;
  dragDrop?: boolean;
};

type TreeViewProps = {
  label: string;
  nodes: TreeNodeData[];
  features?: TreeFeatures;
  /** Ícone dos nós sem `icon` explícito. */
  defaultIcon?: TreeIconKind;
};

type MenuState = { x: number; y: number; id: string };
type DropHint = { id: string; where: DropWhere };
type ClipboardEntry = { node: TreeNodeData; mode: "copy" | "cut" };

/** Fração da altura da linha tratada como "antes"/"depois" ao arrastar; o miolo vira "dentro". */
const EDGE_FRACTION = 0.25;
const NEW_NODE_LABEL = "New node";

/**
 * Árvore interativa (equivalente ao jsTree): expandir, selecionar, checkboxes
 * tri-estado, menu de contexto, arrastar e soltar e navegação por setas.
 */
export function TreeView({ label, nodes: initialNodes, features = {}, defaultIcon = "folder" }: TreeViewProps) {
  const [nodes, setNodes] = useState(initialNodes);
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(collectIds(initialNodes, (node) => Boolean(node.opened))),
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    () => collectIds(initialNodes, (node) => Boolean(node.selected))[0] ?? null,
  );
  const [checkedLeaves, setCheckedLeaves] = useState<Set<string>>(
    () =>
      new Set(
        features.checkbox
          ? initialNodes.flatMap((node) =>
              collectIds([node], (item) => Boolean(item.selected)).flatMap((id) => {
                const found = findNode(initialNodes, id);
                return found ? leafIds(found) : [];
              }),
            )
          : [],
      ),
  );
  const [focusId, setFocusId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropHint, setDropHint] = useState<DropHint | null>(null);
  const [menu, setMenu] = useState<MenuState | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [clipboard, setClipboard] = useState<ClipboardEntry | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef(0);

  const flat = useMemo(() => flattenVisible(nodes, openIds), [nodes, openIds]);
  const tabStopId = focusId && flat.some((item) => item.node.id === focusId) ? focusId : flat[0]?.node.id;

  const nextId = () => {
    idCounter.current += 1;
    return `${label}-new-${idCounter.current}`;
  };

  const focusNode = (id: string) => {
    setFocusId(id);
    containerRef.current?.querySelector<HTMLElement>(`[data-node-id="${id}"]`)?.focus();
  };

  const toggleOpen = (id: string, force?: boolean) =>
    setOpenIds((current) => {
      const next = new Set(current);
      const shouldOpen = force ?? !next.has(id);
      if (shouldOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  const checkStateOf = (node: TreeNodeData): CheckState => {
    const leaves = leafIds(node);
    const checked = leaves.filter((id) => checkedLeaves.has(id)).length;
    if (checked === 0) return "unchecked";
    return checked === leaves.length ? "checked" : "indeterminate";
  };

  const toggleCheck = (node: TreeNodeData) => {
    const leaves = leafIds(node).filter((id) => !findNode(nodes, id)?.disabled);
    const everyChecked = leaves.every((id) => checkedLeaves.has(id));
    setCheckedLeaves((current) => {
      const next = new Set(current);
      leaves.forEach((id) => (everyChecked ? next.delete(id) : next.add(id)));
      return next;
    });
  };

  const select = (node: TreeNodeData) => {
    setSelectedId(node.id);
    if (node.href?.startsWith("http")) window.open(node.href, "_blank", "noopener,noreferrer");
  };

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const current = flat[index];
    const hasChildren = Boolean(current.node.children?.length);
    const isOpen = openIds.has(current.node.id);
    const move = (target: number) => {
      const item = flat[Math.max(0, Math.min(flat.length - 1, target))];
      if (item) focusNode(item.node.id);
    };
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        return move(index + 1);
      case "ArrowUp":
        event.preventDefault();
        return move(index - 1);
      case "Home":
        event.preventDefault();
        return move(0);
      case "End":
        event.preventDefault();
        return move(flat.length - 1);
      case "ArrowRight":
        event.preventDefault();
        if (hasChildren && !isOpen) toggleOpen(current.node.id, true);
        else if (hasChildren) move(index + 1);
        return;
      case "ArrowLeft":
        event.preventDefault();
        if (hasChildren && isOpen) toggleOpen(current.node.id, false);
        else if (current.parentId) focusNode(current.parentId);
        return;
      case "Enter":
      case " ":
        event.preventDefault();
        if (current.node.disabled) return;
        if (features.checkbox && event.key === " ") toggleCheck(current.node);
        else select(current.node);
        return;
      case "F2":
        if (features.contextMenu && !current.node.disabled) setEditingId(current.node.id);
        return;
      default:
    }
  };

  const handleMenuAction = (action: TreeMenuAction) => {
    const targetId = menu?.id;
    setMenu(null);
    const target = targetId ? findNode(nodes, targetId) : undefined;
    if (!target) return;
    if (action === "create") {
      const id = nextId();
      setNodes((current) => addChild(current, target.id, { id, label: NEW_NODE_LABEL }));
      toggleOpen(target.id, true);
      setEditingId(id);
    } else if (action === "rename") {
      setEditingId(target.id);
    } else if (action === "delete") {
      setNodes((current) => removeNode(current, target.id));
    } else if (action === "copy" || action === "cut") {
      setClipboard({ node: target, mode: action });
    } else if (clipboard) {
      const pasted = cloneWithIds(clipboard.node, nextId);
      setNodes((current) => {
        const base = clipboard.mode === "cut" ? removeNode(current, clipboard.node.id) : current;
        return addChild(base, target.id, pasted);
      });
      toggleOpen(target.id, true);
      if (clipboard.mode === "cut") setClipboard(null);
    }
  };

  const handleDragOver = (event: DragEvent, id: string) => {
    if (!dragId) return;
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const offset = (event.clientY - rect.top) / rect.height;
    const where: DropWhere = offset < EDGE_FRACTION ? "before" : offset > 1 - EDGE_FRACTION ? "after" : "inside";
    setDropHint((current) => (current?.id === id && current.where === where ? current : { id, where }));
  };

  const handleDrop = (event: DragEvent, id: string) => {
    if (!dragId) return;
    event.preventDefault();
    const where = dropHint?.id === id ? dropHint.where : "inside";
    setNodes((current) => moveTreeNode(current, dragId, id, where));
    if (where === "inside") toggleOpen(id, true);
    setDragId(null);
    setDropHint(null);
  };

  const openMenu = (event: MouseEvent, node: TreeNodeData) => {
    if (!features.contextMenu || node.disabled) return;
    event.preventDefault();
    setSelectedId(node.id);
    setMenu({ x: event.clientX, y: event.clientY, id: node.id });
  };

  return (
    <>
      <div ref={containerRef} role="tree" aria-label={label} aria-multiselectable={features.checkbox || undefined} className="py-1">
        {flat.map(({ node, depth }, index) => (
          <TreeRow
            key={node.id}
            node={node}
            depth={depth}
            open={openIds.has(node.id)}
            selected={selectedId === node.id}
            focusable={tabStopId === node.id}
            wholeRow={Boolean(features.wholeRow)}
            checkState={features.checkbox ? checkStateOf(node) : null}
            editing={editingId === node.id}
            draggable={Boolean(features.dragDrop)}
            dropWhere={dropHint?.id === node.id ? dropHint.where : null}
            defaultIcon={defaultIcon}
            onToggleOpen={() => toggleOpen(node.id)}
            onSelect={() => select(node)}
            onToggleCheck={() => toggleCheck(node)}
            onContextMenu={(event) => openMenu(event, node)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onFocus={() => setFocusId(node.id)}
            onCommitEdit={(value) => {
              setEditingId(null);
              const trimmed = value.trim();
              if (trimmed) setNodes((current) => renameNode(current, node.id, trimmed));
            }}
            onDragStart={(event) => {
              event.dataTransfer.effectAllowed = "move";
              event.dataTransfer.setData("text/plain", node.id);
              setDragId(node.id);
            }}
            onDragOver={(event) => handleDragOver(event, node.id)}
            onDrop={(event) => handleDrop(event, node.id)}
            onDragEnd={() => {
              setDragId(null);
              setDropHint(null);
            }}
          />
        ))}
      </div>
      {menu ? (
        <TreeContextMenu
          x={menu.x}
          y={menu.y}
          canPaste={clipboard !== null}
          onAction={handleMenuAction}
          onClose={() => setMenu(null)}
        />
      ) : null}
    </>
  );
}
