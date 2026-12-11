import { useCallback, useState, type DragEvent } from "react";

/** MIME próprio: evita que o navegador trate o arrasto como texto/link solto. */
const DRAG_MIME = "application/x-work-item";

export type DragHandlers = {
  draggable: true;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragEnd: () => void;
};

export type DropHandlers = {
  onDragOver: (event: DragEvent<HTMLElement>) => void;
  onDragEnter: (event: DragEvent<HTMLElement>) => void;
  onDragLeave: (event: DragEvent<HTMLElement>) => void;
  onDrop: (event: DragEvent<HTMLElement>) => void;
};

export type DragAndDrop = {
  /** Id do item sendo arrastado (ou `null`). */
  draggingId: string | null;
  /** Id do alvo de soltura atualmente destacado (coluna ou item). */
  overId: string | null;
  dragHandlers: (itemId: string) => DragHandlers;
  dropHandlers: (targetId: string, onDropItem: (itemId: string) => void) => DropHandlers;
};

/**
 * Estado de arrastar/soltar com eventos HTML5 nativos (sem dependências).
 * `dragHandlers(id)` vai no item arrastável; `dropHandlers(targetId, cb)` vai no alvo
 * (coluna ou outro item) e chama `cb(itemId)` quando algo é solto nele.
 */
export function useDragAndDrop(): DragAndDrop {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const reset = useCallback(() => {
    setDraggingId(null);
    setOverId(null);
  }, []);

  const dragHandlers = useCallback(
    (itemId: string): DragHandlers => ({
      draggable: true,
      onDragStart: (event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData(DRAG_MIME, itemId);
        setDraggingId(itemId);
      },
      onDragEnd: reset,
    }),
    [reset],
  );

  const dropHandlers = useCallback(
    (targetId: string, onDropItem: (itemId: string) => void): DropHandlers => ({
      onDragOver: (event) => {
        if (!event.dataTransfer.types.includes(DRAG_MIME)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
      },
      onDragEnter: (event) => {
        if (!event.dataTransfer.types.includes(DRAG_MIME)) return;
        event.preventDefault();
        setOverId(targetId);
      },
      onDragLeave: (event) => {
        // Ignora o "leave" disparado ao entrar num filho do próprio alvo.
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        setOverId((current) => (current === targetId ? null : current));
      },
      onDrop: (event) => {
        event.preventDefault();
        event.stopPropagation();
        const itemId = event.dataTransfer.getData(DRAG_MIME);
        reset();
        if (itemId) onDropItem(itemId);
      },
    }),
    [reset],
  );

  return { draggingId, overId, dragHandlers, dropHandlers };
}
