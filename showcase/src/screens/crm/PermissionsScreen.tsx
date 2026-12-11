import type { TableColumn } from "@ds";
import { PERMISSIONS, type Permission } from "@/data/crm/permissions";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { formatDateCompact } from "./parts/format";
import { ToneBadge } from "./parts/ToneBadge";

const COLUMNS: TableColumn<Permission>[] = [
  sortableColumn("name", "Name", (permission) => permission.name, { render: (permission) => permission.name }),
  {
    key: "assigned",
    header: "Assign To",
    render: (permission) => (
      <span className="flex flex-wrap gap-1">
        {permission.assignedTo.map((assignee) => (
          <ToneBadge key={assignee.label} tone={assignee.tone}>
            {assignee.label}
          </ToneBadge>
        ))}
      </span>
    ),
  },
  sortableColumn("created", "Created Date", (permission) => permission.createdDate, {
    render: (permission) => (
      <span>
        {`${formatDateCompact(permission.createdDate)}, `}
        <small className="text-sm text-ds-ink-muted-48">{permission.createdTime}</small>
      </span>
    ),
  }),
  sortableColumn("users", "Users", (permission) => permission.users, { render: (permission) => permission.users }),
];

const rowKey = (permission: Permission) => permission.id;
const rowLabel = (permission: Permission) => permission.name;
const searchText = (permission: Permission) => `${permission.name} ${permission.assignedTo.map((assignee) => assignee.label).join(" ")}`;

/** Permissions: tabela de permissões com papéis atribuídos (sem filtros, só busca e linhas por página). */
export default function PermissionsScreen() {
  return (
    <CrmDataTable
      columns={COLUMNS}
      rows={PERMISSIONS}
      rowKey={rowKey}
      rowLabel={rowLabel}
      noun="Permissions"
      searchText={searchText}
      searchPlaceholder="Search permissions..."
      actions={["view", "delete"]}
    />
  );
}
