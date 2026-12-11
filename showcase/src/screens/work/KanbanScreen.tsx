import { useMemo, useState } from "react";
import { Button, Card, Modal, Select, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import {
  KANBAN_CARDS,
  KANBAN_COLUMNS,
  KANBAN_PRIORITY_FILTERS,
  KANBAN_STATUS_FILTERS,
  KANBAN_TEAM_FILTERS,
  type KanbanCard,
  type KanbanColumnId,
  type KanbanPriority,
} from "@/data/work/kanban";
import { FilterSelect } from "./parts/FilterSelect";
import { KanbanColumn } from "./parts/KanbanColumn";
import { SearchBox } from "./parts/SearchBox";
import { TaskCard } from "./parts/TaskCard";
import { moveBefore } from "./parts/moveItem";
import { useDragAndDrop } from "./parts/useDragAndDrop";

/** Filtro "Status" do tema usa "Review"/"Completed"; as colunas se chamam "In Review"/"Done". */
const STATUS_FILTER_TO_COLUMN: Record<string, KanbanColumnId> = {
  "To Do": "To Do",
  "In Progress": "In Progress",
  Review: "In Review",
  Completed: "Done",
};

const NEW_TASK_PRIORITIES: readonly KanbanPriority[] = ["Normal", "Medium", "High", "Urgent"];
const NEW_TASK_DUE = "7 Days";

type NewTaskDraft = { title: string; assignee: string; priority: KanbanPriority; column: KanbanColumnId };

const emptyDraft = (column: KanbanColumnId): NewTaskDraft => ({ title: "", assignee: "", priority: "Normal", column });

export default function KanbanScreen() {
  const [cards, setCards] = useState<readonly KanbanCard[]>(KANBAN_CARDS);
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState<NewTaskDraft | null>(null);
  const dnd = useDragAndDrop();

  const visibleCards = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return cards.filter(
      (card) =>
        (!needle || `${card.title} ${card.assignee}`.toLowerCase().includes(needle)) &&
        (!priority || card.priority === priority) &&
        (!status || card.column === STATUS_FILTER_TO_COLUMN[status]),
    );
  }, [cards, query, priority, status]);

  /** Solta no fim da coluna. */
  const dropOnColumn = (column: KanbanColumnId) => (cardId: string) =>
    setCards((current) =>
      moveBefore(
        current.map((card) => (card.id === cardId ? { ...card, column } : card)),
        cardId,
        null,
      ),
    );

  /** Solta sobre outro cartão: entra na coluna dele, antes dele. */
  const dropOnCard = (target: KanbanCard) => (cardId: string) =>
    setCards((current) =>
      moveBefore(
        current.map((card) => (card.id === cardId ? { ...card, column: target.column } : card)),
        cardId,
        target.id,
      ),
    );

  const addTask = () => {
    if (!draft || !draft.title.trim()) return;
    const card: KanbanCard = {
      id: `kb-new-${cards.length + 1}`,
      column: draft.column,
      priority: draft.priority,
      title: draft.title.trim(),
      assignee: draft.assignee.trim() || "Unassigned",
      due: NEW_TASK_DUE,
      subtasks: 0,
      links: 0,
      comments: 0,
    };
    setCards((current) => [...current, card]);
    setDraft(null);
  };

  return (
    <Card
      flush
      title={
        <div className="flex flex-wrap items-center gap-5">
          <SearchBox placeholder="Search task name, assignee..." value={query} onChange={setQuery} />
          <div className="flex items-center gap-2.5">
            <FilterSelect icon="tabler:users" placeholder="Team" options={KANBAN_TEAM_FILTERS} value={team} onChange={setTeam} className="w-48.5" />
            <FilterSelect icon="tabler:flag" placeholder="Priority" options={KANBAN_PRIORITY_FILTERS} value={priority} onChange={setPriority} className="w-32.5" />
            <FilterSelect icon="tabler:circle-check" placeholder="Status" options={KANBAN_STATUS_FILTERS} value={status} onChange={setStatus} className="w-37.5" />
          </div>
        </div>
      }
      actions={
        <Button onClick={() => setDraft(emptyDraft("To Do"))}>
          <Icon name="tabler:plus" className="me-1.5 inline size-3.5" />
          Add New Task
        </Button>
      }
    >
      <div className="flex items-stretch overflow-x-auto bg-ds-surface-pearl/40">
        {KANBAN_COLUMNS.map((column) => {
          const columnCards = visibleCards.filter((card) => card.column === column);
          return (
            <KanbanColumn
              key={column}
              title={column}
              count={columnCards.length}
              isOver={dnd.overId === column}
              dropHandlers={dnd.dropHandlers(column, dropOnColumn(column))}
              onAdd={() => setDraft(emptyDraft(column))}
            >
              {columnCards.map((card) => (
                <TaskCard
                  key={card.id}
                  card={card}
                  dragging={dnd.draggingId === card.id}
                  dropTarget={dnd.overId === card.id && dnd.draggingId !== card.id}
                  dragHandlers={dnd.dragHandlers(card.id)}
                  dropHandlers={dnd.dropHandlers(card.id, dropOnCard(card))}
                  onDelete={(id) => setCards((current) => current.filter((item) => item.id !== id))}
                />
              ))}
            </KanbanColumn>
          );
        })}
      </div>

      <Modal
        open={draft !== null}
        onClose={() => setDraft(null)}
        title="Add New Task"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="pearl" size="sm" onClick={() => setDraft(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={addTask} disabled={!draft?.title.trim()}>
              Add Task
            </Button>
          </div>
        }
      >
        {draft ? (
          <div className="grid gap-4">
            <TextField label="Task title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
            <TextField label="Assignee" value={draft.assignee} onChange={(event) => setDraft({ ...draft, assignee: event.target.value })} />
            <Select
              label="Priority"
              value={draft.priority}
              options={NEW_TASK_PRIORITIES.map((value) => ({ value, label: value }))}
              onValueChange={(value) => setDraft({ ...draft, priority: value as KanbanPriority })}
            />
            <Select
              label="Column"
              value={draft.column}
              options={KANBAN_COLUMNS.map((value) => ({ value, label: value }))}
              onValueChange={(value) => setDraft({ ...draft, column: value as KanbanColumnId })}
            />
          </div>
        ) : null}
      </Modal>
    </Card>
  );
}
