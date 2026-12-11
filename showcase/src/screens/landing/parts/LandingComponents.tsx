import { useState, type ReactNode } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Checkbox,
  Pagination,
  ProgressBar,
  Select,
  Switch,
  Table,
  Tabs,
  TextField,
  Timeline,
  type TableColumn,
  type TimelineItem,
} from "@ds";
import { Icon } from "@/components/Icon";
import { Section, SectionHeading } from "./Section";

const DEMO_TABS = [
  { id: "overview", label: "Overview" },
  { id: "activity", label: "Activity" },
  { id: "billing", label: "Billing" },
];

const PLAN_OPTIONS = [
  { value: "starter", label: "Starter" },
  { value: "team", label: "Team" },
  { value: "enterprise", label: "Enterprise" },
];

type Member = { id: string; name: string; role: string; status: "Active" | "Invited"; avatar: string };

const MEMBERS: Member[] = [
  { id: "1", name: "Rosa Pacheco", role: "Admin", status: "Active", avatar: "/images/users/user-2.jpg" },
  { id: "2", name: "Jonas Moura", role: "Designer", status: "Active", avatar: "/images/users/user-3.jpg" },
  { id: "3", name: "Sergio Leal", role: "Developer", status: "Invited", avatar: "/images/users/user-4.jpg" },
];

const MEMBER_COLUMNS: TableColumn<Member>[] = [
  {
    key: "name",
    header: "Member",
    sortable: true,
    sortValue: (row) => row.name,
    render: (row) => (
      <span className="inline-flex items-center gap-2">
        <Avatar name={row.name} src={row.avatar} size="sm" />
        {row.name}
      </span>
    ),
  },
  { key: "role", header: "Role", render: (row) => row.role },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge tone={row.status === "Active" ? "success" : "warning"}>{row.status}</Badge>,
  },
];

const TIMELINE_ITEMS: TimelineItem[] = [
  { id: "a", title: "Release v1.4 published", time: "2m ago", tone: "success" },
  { id: "b", title: "New brand token pack added", time: "1h ago", tone: "primary" },
  { id: "c", title: "Dark mode audit finished", time: "Yesterday", tone: "info" },
];

const PAGE_COUNT = 8;

function ShowcaseCard({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={`ds-card rounded-ds-lg border border-ds-hairline bg-ds-canvas p-5 ${className ?? ""}`}>
      <h3 className="mb-4 font-ds-text text-ds-caption font-bold uppercase tracking-widest text-ds-ink-muted-48">
        {title}
      </h3>
      {children}
    </div>
  );
}

/** Mural de componentes reais do DS, interativos, no tema atual da página. */
export function LandingComponents() {
  const [tab, setTab] = useState(DEMO_TABS[0].id);
  const [page, setPage] = useState(1);
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(true);
  const [plan, setPlan] = useState("team");

  return (
    <Section id="components">
      <SectionHeading
        eyebrow="Components"
        title="A kit that feels like one product"
        description="These are the actual components, rendered live. Click, type and switch them — they react to the theme above."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ShowcaseCard title="Buttons">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="pearl">Pearl</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <Button className="gap-1.5">
              <Icon name="tabler:plus" />
              With icon
            </Button>
          </div>
        </ShowcaseCard>
        <ShowcaseCard title="Form controls">
          <div className="space-y-3">
            <TextField label="Project name" placeholder="Spark dashboard" />
            <Select label="Plan" options={PLAN_OPTIONS} value={plan} onChange={(event) => setPlan(event.target.value)} />
            <Checkbox label="Accept terms" checked={terms} onChange={(event) => setTerms(event.target.checked)} />
            <Switch checked={notify} onCheckedChange={setNotify} label="Notifications" />
          </div>
        </ShowcaseCard>
        <ShowcaseCard title="Feedback">
          <div className="space-y-3">
            <Alert tone="success" title="Saved">
              Your changes were published.
            </Alert>
            <Alert tone="warning">Your trial ends in 3 days.</Alert>
            <ProgressBar value={64} label="Upload progress" />
            <div className="flex flex-wrap gap-2">
              <Badge tone="primary">New</Badge>
              <Badge tone="success">Paid</Badge>
              <Badge tone="danger">Overdue</Badge>
              <Badge tone="neutral">Draft</Badge>
            </div>
          </div>
        </ShowcaseCard>
        <ShowcaseCard title="Navigation">
          <div className="space-y-4">
            <Breadcrumb items={[{ label: "Spark" }, { label: "Projects" }, { label: "Overview" }]} />
            <Tabs items={DEMO_TABS} value={tab} onChange={setTab} />
            <Pagination page={page} totalPages={PAGE_COUNT} onPageChange={setPage} variant="pager" summary={`Page ${page} of ${PAGE_COUNT}`} />
          </div>
        </ShowcaseCard>
        <ShowcaseCard title="Data table" className="lg:col-span-2">
          <Table
            columns={MEMBER_COLUMNS}
            rows={MEMBERS}
            rowKey={(row) => row.id}
            appearance="flush"
            density="compact"
            footerLabel={false}
          />
        </ShowcaseCard>
        <ShowcaseCard title="Activity">
          <Timeline items={TIMELINE_ITEMS} />
        </ShowcaseCard>
      </div>
    </Section>
  );
}
