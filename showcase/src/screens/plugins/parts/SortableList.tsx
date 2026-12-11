import { useState, type DragEvent } from "react";
import { Badge } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { SortableNode } from "@/data/plugins/sortable";
import { moveNode, shiftNode, type DropPosition } from "./sortableTree";

export type SortableVariant = "plain" | "handle" | "groups";

type SortableListProps = {
  initialNodes: SortableNode[];
  variant?: SortableVariant;
};

type DropTarget = { id: string; position: DropPosition };

type BranchContext = {
  variant: SortableVariant;
  armedId: string | null;
  dropTarget: DropTarget | null;
  onArm: (id: string | null) => void;
  onDragStart: (id: string, event: DragEvent) => void;
  onDragOverRow: (id: string, event: DragEvent) => void;
  onDrop: (id: string, event: DragEvent) => void;
  onDragEnd: () => void;
  onShift: (id: string, offset: -1 | 1) => void;
};

const LIST_BORDER: Record<SortableVariant, string> = {
  plain: "divide-y divide-ds-hairline rounded-ds-sm border border-ds-hairline font-medium",
  handle: "divide-y divide-ds-hairline rounded-ds-sm border border-ds-hairline font-medium",
  groups: "",
};

/**
 * Lista ordenável aninhada (equivalente ao `nested-sortable` do Paces).
 * Arrastar usa drag and drop nativo; os botões de seta fazem o mesmo por teclado.
 */
export function SortableList({ initialNodes, variant = "plain" }: SortableListProps) {
  const [nodes, setNodes] = useState(initialNodes);
  const [dragId, setDragId] = useState<string | null>(null);
  const [armedId, setArmedId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null);

  const resetDrag = () => {
    setDragId(null);
    setArmedId(null);
    setDropTarget(null);
  };

  const context: BranchContext = {
    variant,
    armedId,
    dropTarget,
    onArm: setArmedId,
    onDragStart: (id, event) => {
      event.stopPropagation();
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", id);
      setDragId(id);
    },
    onDragOverRow: (id, event) => {
      if (!dragId) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = event.currentTarget.getBoundingClientRect();
      const position: DropPosition = event.clientY < rect.top + rect.height / 2 ? "before" : "after";
      setDropTarget((current) =>
        current?.id === id && current.position === position ? current : { id, position },
      );
    },
    onDrop: (id, event) => {
      if (!dragId) return;
      event.preventDefault();
      event.stopPropagation();
      const position = dropTarget?.id === id ? dropTarget.position : "after";
      setNodes((current) => moveNode(current, dragId, id, position));
      resetDrag();
    },
    onDragEnd: resetDrag,
    onShift: (id, offset) => setNodes((current) => shiftNode(current, id, offset)),
  };

  return (
    <div className={cn(variant === "groups" ? "divide-y divide-dashed divide-ds-hairline rounded-ds-sm border border-dashed border-ds-hairline" : LIST_BORDER[variant])} role="list">
      {nodes.map((node) => (
        <SortableItem key={node.id} node={node} context={context} sortable={variant !== "groups"} />
      ))}
    </div>
  );
}

type SortableBranchProps = { nodes: SortableNode[]; context: BranchContext; nested: boolean };

function SortableBranch({ nodes, context, nested }: SortableBranchProps) {
  const isGroupChildren = context.variant === "groups";
  return (
    <div
      role="list"
      className={cn(
        nested && !isGroupChildren && LIST_BORDER[context.variant],
        nested && !isGroupChildren && "mt-0",
      )}
    >
      {nodes.map((node) => (
        <SortableItem key={node.id} node={node} context={context} sortable />
      ))}
    </div>
  );
}

type SortableItemProps = { node: SortableNode; context: BranchContext; sortable: boolean };

function SortableItem({ node, context, sortable }: SortableItemProps) {
  const { variant, armedId, dropTarget } = context;
  const handleMode = variant === "handle";
  const isDropTarget = dropTarget?.id === node.id;
  const draggable = sortable && (!handleMode || armedId === node.id);

  const rowIndicator = isDropTarget
    ? dropTarget.position === "before"
      ? "shadow-[0_-2px_0_0_var(--color-ds-primary)]"
      : "shadow-[0_2px_0_0_var(--color-ds-primary)]"
    : "";

  return (
    <div
      role="listitem"
      className="group/item px-4 py-2.5"
      draggable={draggable}
      onDragStart={sortable ? (event) => context.onDragStart(node.id, event) : undefined}
      onDragEnd={context.onDragEnd}
    >
      {node.header ? (
        <div className="mb-2.5 flex items-center gap-2.5">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-ds-full bg-ds-surface-pearl text-ds-primary">
            <Icon name={node.header.icon} className="text-ds-caption" />
          </span>
          <h5 className="font-ds-text text-ds-body font-medium text-ds-ink">{node.label}</h5>
          {node.header.badge ? (
            <span className="ms-auto">
              <Badge tone={node.header.badge.tone}>{node.header.badge.label}</Badge>
            </span>
          ) : null}
        </div>
      ) : (
        <div
          className={cn(
            "flex items-center gap-2 transition-shadow",
            sortable && "cursor-grab",
            rowIndicator,
          )}
          onDragOver={sortable ? (event) => context.onDragOverRow(node.id, event) : undefined}
          onDrop={sortable ? (event) => context.onDrop(node.id, event) : undefined}
        >
          {handleMode ? (
            <span
              aria-hidden
              className="cursor-grab text-ds-ink-muted-48"
              onPointerDown={() => context.onArm(node.id)}
              onPointerUp={() => context.onArm(null)}
            >
              <Icon name="tabler:grip-horizontal" className="align-middle" />
            </span>
          ) : null}
          {node.icon ? <Icon name={node.icon} className="me-0.5 text-ds-caption text-ds-ink-muted-48" /> : null}
          <span className="min-w-0 flex-1">{node.label}</span>
          {sortable ? <ShiftButtons label={node.label} onShift={(offset) => context.onShift(node.id, offset)} /> : null}
        </div>
      )}
      {node.children ? <SortableBranch nodes={node.children} context={context} nested /> : null}
    </div>
  );
}

type ShiftButtonsProps = { label: string; onShift: (offset: -1 | 1) => void };

/** Alternativa por teclado ao arrastar: sobe/desce dentro da mesma lista. */
function ShiftButtons({ label, onShift }: ShiftButtonsProps) {
  const buttonClass =
    "flex size-5 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink-muted-48 hover:bg-ds-surface-pearl hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus";
  return (
    <span className="flex shrink-0 gap-0.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover/item:opacity-100">
      <button type="button" aria-label={`Move ${label} up`} className={buttonClass} onClick={() => onShift(-1)}>
        <Icon name="tabler:chevron-up" />
      </button>
      <button type="button" aria-label={`Move ${label} down`} className={buttonClass} onClick={() => onShift(1)}>
        <Icon name="tabler:chevron-down" />
      </button>
    </span>
  );
}
