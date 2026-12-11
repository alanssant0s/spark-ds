import { useMemo, useState } from "react";
import { type DropdownItem, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { ROLE_DETAIL_CARD, ROLE_DETAIL_USERS, USER_STATUSES, type RoleDetailUser } from "@/data/crm/roles";
import { sortableColumn } from "./parts/columns";
import { CrmDataTable } from "./parts/CrmDataTable";
import { DateTimeCell } from "./parts/DateTimeCell";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal } from "./parts/FormModal";
import { PersonCell } from "./parts/PersonCell";
import { ROLE_FIELDS, USER_FIELDS } from "./parts/roles/roleForms";
import { RoleCard, RoleFooterAction } from "./parts/roles/RoleCard";
import { UserStatusBadge } from "./parts/roles/userStatus";
import { ToneButton } from "./parts/ToneButton";

const COLUMNS: TableColumn<RoleDetailUser>[] = [
  sortableColumn("id", "ID", (user) => user.id, { render: (user) => <h5>{user.id}</h5> }),
  sortableColumn("user", "User", (user) => user.name, { render: (user) => <PersonCell name={user.name} photo={user.photo} subtitle={user.email} className="gap-3" /> }),
  sortableColumn("joined", "Joined Date", (user) => user.joinedDate, {
    render: (user) => <DateTimeCell date={user.joinedDate} time={user.joinedTime} />,
  }),
  sortableColumn("status", "Status", (user) => user.status, { render: (user) => <UserStatusBadge status={user.status} /> }),
];

const rowKey = (user: RoleDetailUser) => user.id;
const rowLabel = (user: RoleDetailUser) => user.name;
const searchText = (user: RoleDetailUser) => `${user.id} ${user.name} ${user.email}`;

/** Role Details: cartão do papel selecionado ao lado da tabela dos seus usuários. */
export default function RoleDetailsScreen() {
  const [statusFilter, setStatusFilter] = useState("");
  const [addingRole, setAddingRole] = useState(false);
  const [editingRole, setEditingRole] = useState(false);
  const [addingUser, setAddingUser] = useState(false);

  const filterRow = useMemo(() => (user: RoleDetailUser) => statusFilter === "" || user.status === statusFilter, [statusFilter]);

  const menu: DropdownItem[] = [
    { id: "edit", label: "Edit", icon: <Icon name="tabler:edit" />, onSelect: () => setEditingRole(true) },
    { id: "remove", label: "Remove", icon: <Icon name="tabler:trash" />, danger: true, onSelect: () => undefined },
  ];

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ds-ink-muted-48">
          Define and manage roles to streamline operations and ensure secure access control.
        </p>
        <ToneButton tone="success" onClick={() => setAddingRole(true)}>
          <Icon name="tabler:plus" className="size-4" />
          Add New Role
        </ToneButton>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
        <div>
          <RoleCard role={ROLE_DETAIL_CARD} menuItems={menu} footerAction={<RoleFooterAction label="Edit Role" onClick={() => setEditingRole(true)} />} />
        </div>
        <div className="min-w-0 lg:col-span-3">
          <CrmDataTable
            columns={COLUMNS}
            rows={ROLE_DETAIL_USERS}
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
                <FilterSelect icon="tabler:user-check" placeholder="Status" options={USER_STATUSES} value={statusFilter} onChange={setStatusFilter} className="w-37.5" />
              </>
            }
            trailingAction={
              <ToneButton tone="secondary" onClick={() => setAddingUser(true)}>
                Add User
              </ToneButton>
            }
          />
        </div>
      </div>
      <FormModal open={addingRole} title="Add New Role" fields={ROLE_FIELDS} submitLabel="Add Role" onClose={() => setAddingRole(false)} />
      <FormModal open={editingRole} title="Edit Role" fields={ROLE_FIELDS} submitLabel="Save Role" onClose={() => setEditingRole(false)} />
      <FormModal open={addingUser} title="Add New User" fields={USER_FIELDS} submitLabel="Add User" onClose={() => setAddingUser(false)} />
    </>
  );
}
