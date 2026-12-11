import { useMemo, useState } from "react";
import { Checkbox, Pagination, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import {
  TICKETS,
  TICKET_PRIORITY_OPTIONS,
  TICKET_STATS,
  TICKET_STATUS_OPTIONS,
  type Ticket,
} from "@/data/comms/tickets";
import { IconTipButton } from "./parts/IconTipButton";
import { TicketStatCard } from "./parts/TicketStatCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton, toneButtonClass } from "./parts/ToneButton";
import { UserAvatar } from "./parts/UserAvatar";
import { FilterSelect, usePageSize } from "./parts/tableControls";
import { useClientPagination } from "@/lib/useClientPagination";

const DEFAULT_PAGE_SIZE = 8;

export default function TicketListScreen() {
  const [tickets, setTickets] = useState<Ticket[]>(TICKETS);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const { pageSize, control: pageSizeControl } = usePageSize(DEFAULT_PAGE_SIZE);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tickets.filter((ticket) => {
      if (status && ticket.status !== status) return false;
      if (priority && ticket.priority !== priority) return false;
      if (!needle) return true;
      return `${ticket.id} ${ticket.requester} ${ticket.subject} ${ticket.agent}`.toLowerCase().includes(needle);
    });
  }, [tickets, query, status, priority]);

  const pagination = useClientPagination(filtered, pageSize);
  const summary = `Showing ${pagination.total === 0 ? 0 : (pagination.page - 1) * pageSize + 1} to ${
    (pagination.page - 1) * pageSize + pagination.pageRows.length
  } of ${pagination.total} Support Tickets`;

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const removeTickets = (ids: ReadonlySet<string>) => {
    setTickets((current) => current.filter((ticket) => !ids.has(ticket.id)));
    setSelected(new Set());
  };

  const columns: TableColumn<Ticket>[] = [
    {
      key: "select",
      header: "",
      width: "2.5rem",
      render: (ticket) => <Checkbox aria-label={`Select ${ticket.id}`} checked={selected.has(ticket.id)} onChange={() => toggle(ticket.id)} />,
    },
    {
      key: "id",
      header: "ID",
      sortable: true,
      sortValue: (ticket) => ticket.id,
      render: (ticket) => (
        <a href="#apps-ticket-details" className="font-semibold text-ds-ink hover:text-ds-primary">
          {ticket.id}
        </a>
      ),
    },
    {
      key: "requester",
      header: "Requested By",
      render: (ticket) => (
        <span className="flex items-center gap-2.5">
          <UserAvatar name={ticket.requester} size="xs" />
          {ticket.requester}
        </span>
      ),
    },
    { key: "subject", header: "Ticket Subject", render: (ticket) => ticket.subject },
    {
      key: "agent",
      header: "Assigned Agent",
      render: (ticket) => (
        <span className="flex items-center gap-2.5">
          <UserAvatar name={ticket.agent} size="xs" />
          <a href="#apps-ticket-details" className="hover:text-ds-primary">
            {ticket.agent}
          </a>
        </span>
      ),
    },
    { key: "priority", header: "Priority", render: (ticket) => <ToneBadge tone={ticket.priorityTone}>{ticket.priority}</ToneBadge> },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (ticket) => ticket.status,
      render: (ticket) => (
        <ToneBadge tone={ticket.statusTone} variant="soft">
          {ticket.status}
        </ToneBadge>
      ),
    },
    {
      key: "created",
      header: "Date Created",
      sortable: true,
      sortValue: (ticket) => ticket.createdDate,
      render: (ticket) => (
        <span>
          {ticket.createdDate} <small className="text-ds-fine-print text-ds-ink-muted-48">{ticket.createdTime}</small>
        </span>
      ),
    },
    { key: "due", header: "Due Date", sortable: true, sortValue: (ticket) => ticket.dueDate, render: (ticket) => ticket.dueDate },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      render: (ticket) => (
        <span className="flex justify-center gap-1.5">
          <a href="#apps-ticket-details" aria-label={`View ${ticket.id}`} className="inline-flex size-7.5 items-center justify-center rounded-ds-sm border border-ds-hairline text-ds-ink-muted-80 hover:border-ds-ink-muted-48">
            <Icon name="tabler:eye" />
          </a>
          <IconTipButton icon="tabler:edit" label={`Edit ${ticket.id}`} />
          <IconTipButton icon="tabler:trash" label={`Delete ${ticket.id}`} onClick={() => removeTickets(new Set([ticket.id]))} />
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-2.5">
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 lg:grid-cols-5">
        {TICKET_STATS.map((stat) => (
          <TicketStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <Table
        density="compact"
        columns={columns}
        rows={pagination.pageRows}
        rowKey={(ticket) => ticket.id}
        footerLabel={false}
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <TextField
                size="sm"
                value={query}
                placeholder="Search tickets..."
                aria-label="Search tickets"
                leading={<Icon name="tabler:search" className="size-4" />}
                className="w-full sm:w-56"
                onChange={(event) => setQuery(event.target.value)}
              />
              <a href="#apps-ticket-create" className={toneButtonClass({ tone: "primary", size: "md" })}>
                <Icon name="tabler:plus" /> New Ticket
              </a>
              {selected.size > 0 ? (
                <ToneButton tone="danger" onClick={() => removeTickets(selected)}>
                  Delete
                </ToneButton>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="me-2.5 font-semibold text-ds-ink">Filter By:</span>
              <FilterSelect label="Status" options={TICKET_STATUS_OPTIONS} value={status} onChange={setStatus} />
              <FilterSelect label="Priority" options={TICKET_PRIORITY_OPTIONS} value={priority} onChange={setPriority} />
              {pageSizeControl}
            </div>
          </div>
        }
        footer={
          <Pagination variant="pager" page={pagination.page} totalPages={pagination.totalPages} summary={summary} onPageChange={pagination.setPage} />
        }
      />
    </div>
  );
}
