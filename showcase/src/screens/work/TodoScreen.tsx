import { useMemo, useState } from "react";
import { Button, Card, EmptyState, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { TODO_ITEMS, TODO_PRIORITY_FILTERS, TODO_STATUS_FILTERS, type TodoItem } from "@/data/work/todo";
import { FilterSelect } from "./parts/FilterSelect";
import { SearchBox } from "./parts/SearchBox";
import { NewTodoModal, TodoDetailModal, type NewTodoValues } from "./parts/TodoModals";
import { TodoRow } from "./parts/TodoRow";

const NEW_TODO_DEFAULT_DUE = "Today";
const NEW_TODO_SUBTASKS = 5;

const ALL = "All";
const DATE_FIELD_ID = "todo-date";
const FIELD_LABEL_CLASS = "mb-3 block font-ds-text text-ds-body font-semibold text-ds-ink";

export default function TodoScreen() {
  const [items, setItems] = useState<readonly TodoItem[]>(TODO_ITEMS);
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const [date, setDate] = useState("");
  const [creating, setCreating] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const itemStatus = item.completed ? "Completed" : item.status;
      return (
        (!needle || item.title.toLowerCase().includes(needle)) &&
        (priority === ALL || item.priority === priority) &&
        (status === ALL || itemStatus === status)
      );
    });
  }, [items, query, priority, status]);

  const toggle = (id: string) => setItems((current) => current.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
  const remove = (id: string) => setItems((current) => current.filter((item) => item.id !== id));

  const add = (values: NewTodoValues) =>
    setItems((current) => [
      {
        id: `todo-new-${current.length + 1}`,
        title: values.title,
        assignees: [values.assignee.replace(/^@/, "").trim() || "Unassigned"],
        status: values.status,
        due: values.due.trim() || NEW_TODO_DEFAULT_DUE,
        subtasksDone: 0,
        subtasksTotal: NEW_TODO_SUBTASKS,
        comments: 0,
        priority: values.priority,
        completed: false,
      },
      ...current,
    ]);

  return (
    <div className="flex flex-col gap-1.25 lg:h-[calc(100vh-200px)] lg:flex-row">
      <Card className="lg:w-80 lg:shrink-0">
        <Button className="w-full bg-ds-success! hover:bg-ds-success!" onClick={() => setCreating(true)}>
          Create New <Icon name="tabler:plus" className="ms-1 inline size-4" />
        </Button>
        <div className="my-5">
          <label htmlFor={DATE_FIELD_ID} className={FIELD_LABEL_CLASS}>
            Select Date
          </label>
          <TextField id={DATE_FIELD_ID} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </div>
        <div className="mb-5">
          <p className={FIELD_LABEL_CLASS}>Select Priority</p>
          <FilterSelect required placeholder="Priority" options={TODO_PRIORITY_FILTERS} value={priority} onChange={setPriority} />
        </div>
        <div className="mb-5">
          <p className={FIELD_LABEL_CLASS}>Select Status</p>
          <FilterSelect required placeholder="Status" options={TODO_STATUS_FILTERS} value={status} onChange={setStatus} />
        </div>
      </Card>

      <Card
        className="min-h-0 min-w-0 flex-1"
        bodyClassName="min-h-0 overflow-y-auto"
        flush
        title="Tasks"
        actions={<SearchBox placeholder="Search here..." value={query} onChange={setQuery} />}
      >
        {visible.length > 0 ? (
          <ul>
            {visible.map((item) => (
              <TodoRow key={item.id} item={item} onToggle={toggle} onOpen={setOpenId} onDelete={remove} />
            ))}
          </ul>
        ) : (
          <EmptyState title="No tasks found" description="Try a different search or filter." />
        )}
      </Card>

      <NewTodoModal open={creating} onClose={() => setCreating(false)} onAdd={add} />
      <TodoDetailModal item={items.find((item) => item.id === openId) ?? null} onClose={() => setOpenId(null)} onToggle={toggle} />
    </div>
  );
}
