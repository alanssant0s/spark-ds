import { useMemo, useState } from "react";
import { type DropdownItem, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { ROLE_CARDS, ROLE_NAMES, ROLE_USERS, USER_STATUSES, type RoleCard as RoleCardData, type RoleUser } from "@/data/crm/roles";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { DateTimeCell } from "./parts/DateTimeCell";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal } from "./parts/FormModal";
import { PersonCell } from "./parts/PersonCell";
import { ROLE_FIELDS, USER_FIELDS, parseResponsibilities } from "./parts/roles/roleForms";
import { RoleCard, RoleFooterAction } from "./parts/roles/RoleCard";
import { UserStatusBadge } from "./parts/roles/userStatus";
import { ToneButton } from "./parts/ToneButton";

const DETAILS_HREF = "#apps-users-role-details";
const DEFAULT_ROLE_ICON = "tabler:shield-lock";
const NEW_ROLE_UPDATED = "just now";

const COLUMNS: TableColumn<RoleUser>[] = [
  sortableColumn("id", "ID", (user) => user.id, { render: (user) => <h5>{user.id}</h5> }),
  sortableColumn("user", "User", (user) => user.name, { render: (user) => <PersonCell name={user.name} photo={user.photo} subtitle={user.email} className="gap-3" /> }),
  sortableColumn("role", "Role", (user) => user.role, { render: (user) => user.role }),
  sortableColumn("updated", "Last Updated", (user) => user.updatedDate, {
    render: (user) => <DateTimeCell date={user.updatedDate} time={user.updatedTime} />,
  }),
  sortableColumn("status", "Status", (user) => user.status, { render: (user) => <UserStatusBadge status={user.status} /> }),
];

const rowKey = (user: RoleUser) => user.id;
const rowLabel = (user: RoleUser) => user.name;
const searchText = (user: RoleUser) => `${user.id} ${user.name} ${user.email} ${user.role}`;

/** Manage Roles: cartões de papéis (com "Add New Role") e tabela de usuários filtrável. */
export default function RolesScreen() {
  const [roles, setRoles] = useState<RoleCardData[]>(ROLE_CARDS);
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [addingRole, setAddingRole] = useState(false);
  const [addingUser, setAddingUser] = useState(false);

  const filterRow = useMemo(
    () => (user: RoleUser) => (roleFilter === "" || user.role === roleFilter) && (statusFilter === "" || user.status === statusFilter),
    [roleFilter, statusFilter],
  );

  const removeRole = (id: string) => setRoles((current) => current.filter((role) => role.id !== id));

  const menuFor = (role: RoleCardData): DropdownItem[] => [
    { id: "view", label: "View", icon: <Icon name="tabler:eye" />, onSelect: () => { window.location.hash = DETAILS_HREF; } },
    { id: "edit", label: "Edit", icon: <Icon name="tabler:edit" />, onSelect: () => undefined },
    { id: "remove", label: "Remove", icon: <Icon name="tabler:trash" />, danger: true, onSelect: () => removeRole(role.id) },
  ];

  const addRole = (values: Record<string, string>) => {
    const name = values.name?.trim();
    if (!name) return;
    const next: RoleCardData = {
      id: `${name.toLowerCase().replace(/\s+/g, "-")}-${roles.length + 1}`,
      name,
      description: values.description?.trim() ?? "",
      icon: DEFAULT_ROLE_ICON,
      responsibilities: parseResponsibilities(values.responsibilities ?? ""),
      totalUsers: 0,
      members: [],
      updated: NEW_ROLE_UPDATED,
    };
    setRoles((current) => [...current, next]);
  };

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ds-ink-muted-48">Manage roles for smoother operations and secure access.</p>
        <ToneButton tone="success" onClick={() => setAddingRole(true)}>
          <Icon name="tabler:plus" className="size-4" />
          Add New Role
        </ToneButton>
      </div>
      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {roles.map((role) => (
          <RoleCard key={role.id} role={role} menuItems={menuFor(role)} footerAction={<RoleFooterAction label="Details" href={DETAILS_HREF} />} />
        ))}
      </div>
      <CrmDataTable
        columns={COLUMNS}
        rows={ROLE_USERS}
        rowKey={rowKey}
        rowLabel={rowLabel}
        noun="Users"
        searchText={searchText}
        searchPlaceholder="Search Users..."
        selectable
        actions={["view", "edit", "delete"]}
        filterRow={filterRow}
        filters={
          <>
            <FilterSelect icon="tabler:user-hexagon" placeholder="Role" options={ROLE_NAMES} value={roleFilter} onChange={setRoleFilter} className="w-45.5" />
            <FilterSelect icon="tabler:user-check" placeholder="Status" options={USER_STATUSES} value={statusFilter} onChange={setStatusFilter} className="w-37.5" />
          </>
        }
        trailingAction={
          <ToneButton tone="secondary" onClick={() => setAddingUser(true)}>
            Add User
          </ToneButton>
        }
      />
      <FormModal open={addingRole} title="Add New Role" fields={ROLE_FIELDS} submitLabel="Add Role" onClose={() => setAddingRole(false)} onSubmit={addRole} />
      <FormModal open={addingUser} title="Add New User" fields={USER_FIELDS} submitLabel="Add User" onClose={() => setAddingUser(false)} />
    </>
  );
}
