import { useState } from "react";
import { Button, Card, Select, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import {
  TASK_FORM_MEMBERS,
  TASK_FORM_PRIORITIES,
  TASK_FORM_STATUSES,
} from "@/data/work/details";
import { goTo } from "./parts/navigate";

type TaskForm = {
  title: string;
  description: string;
  startDate: string;
  dueDate: string;
  assignee: string;
  priority: string;
  status: string;
  attachment: string;
};

const INITIAL_FORM: TaskForm = {
  title: "",
  description: "",
  startDate: "",
  dueDate: "",
  assignee: "",
  priority: "",
  status: TASK_FORM_STATUSES[0],
  attachment: "",
};

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value }));

export default function TaskCreateScreen() {
  const [form, setForm] = useState<TaskForm>(INITIAL_FORM);
  const set = <K extends keyof TaskForm>(key: K, value: TaskForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="px-3">
      <Card>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            goTo("apps-task-list");
          }}
        >
          <TextField
            label="Task Title"
            required
            placeholder="Enter task title"
            value={form.title}
            onChange={(event) => set("title", event.target.value)}
          />
          <TextArea
            label="Description"
            rows={4}
            placeholder="Write a short task description..."
            value={form.description}
            onChange={(event) => set("description", event.target.value)}
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <TextField
              label="Start Date"
              type="date"
              value={form.startDate}
              onChange={(event) => set("startDate", event.target.value)}
            />
            <TextField
              label="Due Date"
              type="date"
              value={form.dueDate}
              onChange={(event) => set("dueDate", event.target.value)}
            />
          </div>
          <Select
            label="Assigned To"
            placeholder="Choose member"
            value={form.assignee}
            options={toOptions(TASK_FORM_MEMBERS)}
            onValueChange={(value) => set("assignee", value)}
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Select
              label="Priority"
              placeholder="Select priority"
              value={form.priority}
              options={toOptions(TASK_FORM_PRIORITIES)}
              onValueChange={(value) => set("priority", value)}
            />
            <Select
              label="Status"
              value={form.status}
              options={toOptions(TASK_FORM_STATUSES)}
              onValueChange={(value) => set("status", value)}
            />
          </div>
          <TextField
            label="Attachment"
            type="file"
            onChange={(event) =>
              set("attachment", event.target.files?.[0]?.name ?? "")
            }
          />
          <div className="mt-7.5 flex justify-end gap-2.5">
            <Button
              type="button"
              variant="ghost"
              className="bg-ds-surface-pearl! hover:text-ds-primary"
              onClick={() => goTo("apps-task-list")}
            >
              Cancel
            </Button>
            <Button type="submit">
              <Icon name="tabler:plus" className="me-1 inline size-4" />
              Create Task
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
