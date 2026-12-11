import { useMemo, useState } from "react";
import { Button, Card, EmptyState } from "@ds";
import { ISSUES, ISSUE_STATUS_TONE, type Issue } from "@/data/work/issues";
import { useClientPagination } from "@/lib/useClientPagination";
import { IssueDetailsModal } from "./parts/IssueDetailsModal";
import { IssueFormModal, parseTags, type IssueFormValues } from "./parts/IssueFormModal";
import { IssueRow } from "./parts/IssueRow";
import { SearchBox } from "./parts/SearchBox";
import { TableFooter } from "./parts/TableFooter";

const PAGE_SIZE = 8;
const FIRST_NEW_ISSUE_NUMBER = 112;
const MAX_PERCENT = 100;
const RESOLVED = "Resolved";

const pad = (value: number) => String(value).padStart(2, "0");
const formatDate = (date: Date) => `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;

/** Aplica os valores do formulário sobre uma issue, mantendo coerentes tom, rótulo de data e progresso. */
function applyValues(base: Issue, values: IssueFormValues): Issue {
  const resolved = values.status === RESOLVED;
  return {
    ...base,
    title: values.title,
    assignee: values.assignee,
    status: values.status,
    statusTone: ISSUE_STATUS_TONE[values.status],
    dueLabel: resolved ? "Resolved" : "Due",
    due: values.due || base.due,
    progress: resolved ? MAX_PERCENT : base.progress,
    tags: parseTags(values.tags),
    description: values.description || undefined,
  };
}

type FormTarget = { mode: "closed" } | { mode: "new" } | { mode: "edit"; issue: Issue };

export default function IssueTrackerScreen() {
  const [issues, setIssues] = useState<readonly Issue[]>(ISSUES);
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState<Issue | null>(null);
  const [form, setForm] = useState<FormTarget>({ mode: "closed" });

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? issues.filter((issue) => `${issue.id} ${issue.title} ${issue.assignee} ${issue.status}`.toLowerCase().includes(needle)) : [...issues];
  }, [issues, query]);

  const pagination = useClientPagination(filtered, PAGE_SIZE);

  const remove = (issue: Issue) => {
    setIssues((current) => current.filter((item) => item.id !== issue.id));
    setViewing(null);
  };

  const submit = (values: IssueFormValues) => {
    if (form.mode === "edit") {
      const target = form.issue;
      setIssues((current) => current.map((item) => (item.id === target.id ? applyValues(item, values) : item)));
    } else if (form.mode === "new") {
      const created: Issue = applyValues(
        {
          id: `ISSUE-${FIRST_NEW_ISSUE_NUMBER + issues.length - ISSUES.length}`,
          title: "",
          status: "Open",
          statusTone: "danger",
          assignee: "",
          created: formatDate(new Date()),
          dueLabel: "Due",
          due: "",
          tags: [],
          progress: 0,
          comments: 0,
          files: 0,
        },
        values,
      );
      setIssues((current) => [created, ...current]);
    }
    setForm({ mode: "closed" });
  };

  const closeForm = () => setForm({ mode: "closed" });

  return (
    <Card
      flush
      title={
        <SearchBox
          placeholder="Search issues..."
          value={query}
          onChange={(value) => {
            setQuery(value);
            pagination.setPage(1);
          }}
        />
      }
      actions={
        <Button className="bg-ds-success hover:bg-ds-success" onClick={() => setForm({ mode: "new" })}>
          Add New Issues
        </Button>
      }
    >
      <div className="p-5">
        {pagination.total === 0 ? (
          <EmptyState title="No issues found" description="Try a different search." />
        ) : (
          <table className="w-full border-collapse text-left">
            <tbody>
              {pagination.pageRows.map((issue) => (
                <IssueRow
                  key={issue.id}
                  issue={issue}
                  onView={() => setViewing(issue)}
                  onEdit={() => setForm({ mode: "edit", issue })}
                  onDelete={() => remove(issue)}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
      <TableFooter
        page={pagination.page}
        totalPages={pagination.totalPages}
        summary={pagination.summary.replace("records", "issues")}
        onPageChange={pagination.setPage}
      />

      <IssueDetailsModal
        issue={viewing}
        onClose={() => setViewing(null)}
        onEdit={(issue) => {
          setViewing(null);
          setForm({ mode: "edit", issue });
        }}
        onDelete={remove}
      />
      {form.mode !== "closed" ? (
        <IssueFormModal key={form.mode === "edit" ? form.issue.id : "new"} open issue={form.mode === "edit" ? form.issue : null} onClose={closeForm} onSubmit={submit} />
      ) : null}
    </Card>
  );
}
