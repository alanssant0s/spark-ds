import { useState } from "react";
import { Button, Modal, Select, TextArea, TextField } from "@ds";
import { ISSUE_STATUS_OPTIONS, type Issue, type IssueStatus } from "@/data/work/issues";

export type IssueFormValues = {
  title: string;
  assignee: string;
  status: IssueStatus;
  due: string;
  /** Tags separadas por vírgula. */
  tags: string;
  description: string;
};

const EMPTY: IssueFormValues = { title: "", assignee: "", status: "Open", due: "", tags: "", description: "" };

const STATUS_OPTIONS = ISSUE_STATUS_OPTIONS.map((status) => ({ value: status, label: status }));

const toValues = (issue: Issue | null): IssueFormValues =>
  issue
    ? {
        title: issue.title,
        assignee: issue.assignee,
        status: issue.status,
        due: issue.due,
        tags: issue.tags.join(", "),
        description: issue.description ?? "",
      }
    : EMPTY;

export const parseTags = (raw: string): string[] =>
  raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

export type IssueFormModalProps = {
  open: boolean;
  /** Issue em edição; `null` cria uma nova. */
  issue: Issue | null;
  onClose: () => void;
  onSubmit: (values: IssueFormValues) => void;
};

/** Formulário de criação/edição de issue. */
export function IssueFormModal({ open, issue, onClose, onSubmit }: IssueFormModalProps) {
  const [values, setValues] = useState<IssueFormValues>(() => toValues(issue));
  const set = <K extends keyof IssueFormValues>(key: K, value: IssueFormValues[K]) => setValues((current) => ({ ...current, [key]: value }));
  const valid = values.title.trim() !== "" && values.assignee.trim() !== "";

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={issue ? "Edit Issue" : "Add New Issue"}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="pearl" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" disabled={!valid} onClick={() => onSubmit({ ...values, title: values.title.trim(), assignee: values.assignee.trim() })}>
            {issue ? "Save Changes" : "Add Issue"}
          </Button>
        </div>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <TextField className="md:col-span-2" label="Title" value={values.title} onChange={(event) => set("title", event.target.value)} />
        <TextField label="Assignee" value={values.assignee} onChange={(event) => set("assignee", event.target.value)} />
        <Select label="Status" value={values.status} options={STATUS_OPTIONS} onValueChange={(value) => set("status", value as IssueStatus)} />
        <TextField label="Due Date" placeholder="dd.MM.yyyy" value={values.due} onChange={(event) => set("due", event.target.value)} />
        <TextField label="Tags" hint="Comma separated" value={values.tags} onChange={(event) => set("tags", event.target.value)} />
        <TextArea className="md:col-span-2" label="Description" value={values.description} onChange={(event) => set("description", event.target.value)} />
      </div>
    </Modal>
  );
}
