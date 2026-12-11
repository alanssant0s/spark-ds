import { useEffect, useRef, type DragEvent, type KeyboardEvent, type MouseEvent } from "react";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import type { TreeNodeData, TreeIconKind } from "@/data/plugins/treeView";
import type { DropWhere } from "./treeOps";
import { TREE_ICON_NAME, TREE_INDENT_REM, TREE_TONE_CLASS } from "./treeStyles";

export type CheckState = "checked" | "unchecked" | "indeterminate";

type TreeRowProps = {
  node: TreeNodeData;
  depth: number;
  open: boolean;
  selected: boolean;
  focusable: boolean;
  wholeRow: boolean;
  /** Estado do checkbox; `null` quando a árvore não usa checkboxes. */
  checkState: CheckState | null;
  editing: boolean;
  draggable: boolean;
  dropWhere: DropWhere | null;
  defaultIcon: TreeIconKind;
  onToggleOpen: () => void;
  onSelect: () => void;
  onToggleCheck: () => void;
  onContextMenu: (event: MouseEvent) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  onFocus: () => void;
  onCommitEdit: (label: string) => void;
  onDragStart: (event: DragEvent) => void;
  onDragOver: (event: DragEvent) => void;
  onDrop: (event: DragEvent) => void;
  onDragEnd: () => void;
};

const DROP_CLASS: Record<DropWhere, string> = {
  before: "shadow-[0_-2px_0_0_var(--color-ds-primary)]",
  after: "shadow-[0_2px_0_0_var(--color-ds-primary)]",
  inside: "outline outline-1 -outline-offset-1 outline-ds-primary",
};

function Label({ node }: { node: TreeNodeData }) {
  if (!node.highlight || !node.label.includes(node.highlight)) return <>{node.label}</>;
  const [before, after] = node.label.split(node.highlight);
  return (
    <>
      {before}
      <span className="font-semibold text-ds-danger italic">{node.highlight}</span>
      {after}
    </>
  );
}

/** Linha de um nó: expansor, checkbox opcional, ícone e rótulo (ou campo de renomear). */
export function TreeRow(props: TreeRowProps) {
  const { node, depth, open, selected, focusable, wholeRow, checkState, editing, dropWhere } = props;
  const hasChildren = Boolean(node.children?.length);
  const iconKind: TreeIconKind = node.icon ?? (open && hasChildren ? "folder-open" : props.defaultIcon);
  const toneClass = TREE_TONE_CLASS[node.tone ?? (iconKind === "folder" || iconKind === "folder-open" ? "warning" : "muted")];
  const checkboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (checkboxRef.current) checkboxRef.current.indeterminate = checkState === "indeterminate";
  }, [checkState]);

  const labelClass = cn(
    "rounded-ds-xs px-1.5 py-0.5",
    node.disabled && "text-ds-ink-muted-48",
    selected && !wholeRow && "bg-ds-primary-soft text-ds-primary",
    selected && wholeRow && "text-ds-primary",
  );

  return (
    <div
      role="treeitem"
      aria-level={depth + 1}
      aria-expanded={hasChildren ? open : undefined}
      aria-selected={selected}
      aria-disabled={node.disabled || undefined}
      data-node-id={node.id}
      tabIndex={props.focusable ? 0 : -1}
      draggable={props.draggable && !node.disabled && !editing}
      onClick={() => !node.disabled && props.onSelect()}
      onContextMenu={props.onContextMenu}
      onKeyDown={props.onKeyDown}
      onFocus={props.onFocus}
      onDragStart={props.onDragStart}
      onDragOver={props.onDragOver}
      onDrop={props.onDrop}
      onDragEnd={props.onDragEnd}
      className={cn(
        "flex items-center gap-1.5 rounded-ds-xs py-0.5 pe-2 font-ds-text text-ds-caption text-ds-ink outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus",
        !node.disabled && "cursor-pointer",
        wholeRow && selected && "bg-ds-primary-soft",
        wholeRow && !selected && !node.disabled && "hover:bg-ds-surface-pearl",
        dropWhere && DROP_CLASS[dropWhere],
      )}
      style={{ paddingInlineStart: `${depth * TREE_INDENT_REM}rem` }}
      data-focusable={focusable || undefined}
    >
      {hasChildren ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={(event) => {
            event.stopPropagation();
            props.onToggleOpen();
          }}
          className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink-muted-48 hover:text-ds-ink"
        >
          <Icon name="tabler:caret-right-filled" className={cn("text-[0.7em] transition-transform", open && "rotate-90")} />
        </button>
      ) : (
        <span className="size-5 shrink-0" aria-hidden />
      )}
      {checkState ? (
        <input
          ref={checkboxRef}
          type="checkbox"
          tabIndex={-1}
          aria-label={`Check ${node.label}`}
          checked={checkState === "checked"}
          disabled={node.disabled}
          onClick={(event) => event.stopPropagation()}
          onChange={props.onToggleCheck}
          className="size-3.5 shrink-0 cursor-pointer accent-ds-primary"
        />
      ) : null}
      <Icon name={TREE_ICON_NAME[iconKind]} className={cn("shrink-0 text-base", node.disabled ? "text-ds-ink-muted-48" : toneClass)} />
      {editing ? (
        <input
          autoFocus
          aria-label={`Rename ${node.label}`}
          defaultValue={node.label}
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => {
            event.stopPropagation();
            if (event.key === "Enter") props.onCommitEdit(event.currentTarget.value);
            if (event.key === "Escape") props.onCommitEdit(node.label);
          }}
          onBlur={(event) => props.onCommitEdit(event.currentTarget.value)}
          className="min-w-0 rounded-ds-xs border border-ds-primary bg-ds-canvas px-1.5 py-0.5 text-ds-caption text-ds-ink outline-none"
        />
      ) : (
        <span className={labelClass}>
          <Label node={node} />
        </span>
      )}
    </div>
  );
}
