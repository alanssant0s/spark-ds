import { useState } from "react";
import { Button, Modal, Select, TextField } from "@ds";
import { MemberAvatar } from "./MemberAvatar";
import type { TodoItem } from "@/data/work/todo";
import type { Priority, TaskStatus } from "@/data/work/types";
import { MemberAvatarGroup } from "./MemberAvatarGroup";
import { ToneBadge } from "./ToneBadge";
import { PRIORITY_TONE, TASK_STATUS_TONE } from "./tones";

const NEW_PRIORITIES: readonly Priority[] = ["Low", "Medium", "High"];
const NEW_STATUSES: readonly TaskStatus[] = ["New", "In Progress", "Scheduled", "Urgent"];

const options = (values: readonly string[]) => values.map((value) => ({ value, label: value }));

export type NewTodoValues = {
  title: string;
  due: string;
  priority: Priority;
  status: TaskStatus;
  assignee: string;
};

const EMPTY: NewTodoValues = { title: "", due: "", priority: "Low", status: "New", assignee: "" };

export type NewTodoModalProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (values: NewTodoValues) => void;
};

/** Modal "Add New Task" do Todo. */
export function NewTodoModal({ open, onClose, onAdd }: NewTodoModalProps) {
  const [values, setValues] = useState<NewTodoValues>(EMPTY);
  const set = <K extends keyof NewTodoValues>(key: K, value: NewTodoValues[K]) => setValues((current) => ({ ...current, [key]: value }));

  const close = () => {
    setValues(EMPTY);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Add New Task"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="pearl" size="sm" onClick={close}>
            Cancel
          </Button>
          <Button
            size="sm"
            disabled={!values.title.trim()}
            onClick={() => {
              onAdd({ ...values, title: values.title.trim() });
              close();
            }}
          >
            Add Task
          </Button>
        </div>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <TextField className="md:col-span-2" label="Task Title" value={values.title} onChange={(event) => set("title", event.target.value)} />
        <TextField label="Due Date" placeholder="Today" value={values.due} onChange={(event) => set("due", event.target.value)} />
        <Select label="Priority" value={values.priority} options={options(NEW_PRIORITIES)} onValueChange={(value) => set("priority", value as Priority)} />
        <Select
          className="md:col-span-2"
          label="Status"
          value={values.status}
          options={options(NEW_STATUSES)}
          onValueChange={(value) => set("status", value as TaskStatus)}
        />
        <TextField
          className="md:col-span-2"
          label="Assign To"
          hint="set @username"
          value={values.assignee}
          onChange={(event) => set("assignee", event.target.value)}
        />
      </div>
    </Modal>
  );
}

const ASSIGNED_BY = "Fabio Duarte";

const DETAIL_COMMENTS: readonly { id: string; author: string; when: string; text: string }[] = [
  { id: "dc1", author: "Diego Alves", when: "20 minutes ago", text: "Loved your recent project! Really curious to see how you implemented the animations." },
  { id: "dc2", author: "Clara Neri", when: "12 minutes ago", text: "I created something similar in Angular last month — would love to swap tips!" },
];

export type TodoDetailModalProps = {
  item: TodoItem | null;
  onClose: () => void;
  onToggle: (id: string) => void;
};

/** Modal de detalhes de uma tarefa do Todo, com botão "Mark as Complete". */
export function TodoDetailModal({ item, onClose, onToggle }: TodoDetailModalProps) {
  if (!item) return null;
  const status = item.completed ? "Completed" : item.status;
  return (
    <Modal
      open
      onClose={onClose}
      title={item.title}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="pearl" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onToggle(item.id);
              onClose();
            }}
          >
            {item.completed ? "Mark as Incomplete" : "Mark as Complete"}
          </Button>
        </div>
      }
    >
      <div className="mb-5 flex items-center gap-2.5">
        <MemberAvatar name={ASSIGNED_BY} size="sm" />
        <span className="font-ds-text text-ds-caption text-ds-ink">
          <span className="font-semibold">Assigned by:</span> {ASSIGNED_BY}
        </span>
      </div>
      <dl className="mb-5 grid grid-cols-3 gap-5">
        <div>
          <dt className="mb-1 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Status</dt>
          <dd>
            <ToneBadge tone={TASK_STATUS_TONE[status]} variant="outline">
              {status}
            </ToneBadge>
          </dd>
        </div>
        <div>
          <dt className="mb-1 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Priority</dt>
          <dd>
            <ToneBadge tone={PRIORITY_TONE[item.priority]}>{item.priority}</ToneBadge>
          </dd>
        </div>
        <div>
          <dt className="mb-1 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Due Date</dt>
          <dd className="font-ds-text text-ds-caption font-semibold text-ds-ink">{item.due}</dd>
        </div>
        <div>
          <dt className="mb-1 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Progress</dt>
          <dd className="font-ds-text text-ds-caption font-medium text-ds-ink">
            {item.subtasksDone}/{item.subtasksTotal}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="mb-1 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Assigned To</dt>
          <dd>
            <MemberAvatarGroup names={item.assignees} />
          </dd>
        </div>
      </dl>
      <ul className="space-y-4 border-t border-dashed border-ds-hairline pt-5">
        {DETAIL_COMMENTS.map((comment) => (
          <li key={comment.id} className="flex items-start gap-2.5">
            <MemberAvatar name={comment.author} size="sm" />
            <div>
              <h5 className="font-ds-text text-ds-caption font-semibold text-ds-ink">
                {comment.author} <small className="font-normal text-ds-ink-muted-48">{comment.when}</small>
              </h5>
              <p className="font-ds-text text-ds-caption text-ds-ink-muted-80">{comment.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
