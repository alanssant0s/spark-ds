import type { TableColumn } from "@ds";
import { ATTRIBUTES, ATTRIBUTE_TYPES, type AttributeRow } from "@/data/ecommerce/attributes";
import { DateTimeCell, PersonCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { StatusSwitch } from "./parts/StatusSwitch";
import { ToneButton } from "./parts/ToneButton";

const filters: ListFilter<AttributeRow>[] = [
  { id: "type", placeholder: "Type", width: "w-36.5", icon: "tabler:wand", options: optionsFrom(ATTRIBUTE_TYPES), test: (row, value) => row.type === value },
];

const columns: TableColumn<AttributeRow>[] = [
  { key: "name", header: "Attribute Name", sortable: true, sortValue: (row) => row.name, render: (row) => <h6 className="font-ds-secondary leading-normal font-medium text-ds-ink">{row.name}</h6> },
  { key: "type", header: "Type", sortable: true, sortValue: (row) => row.type, render: (row) => row.type },
  { key: "values", header: "Values", render: (row) => <span className="text-ds-ink-muted-48">{row.values}</span> },
  { key: "status", header: "Status", render: (row) => <StatusSwitch initial={row.active} label={`${row.name} status`} /> },
  { key: "created", header: "Created Date", render: (row) => <DateTimeCell value={row.created} timeClassName="text-xs" /> },
  { key: "updated", header: "Last Updated", render: (row) => <DateTimeCell value={row.updated} timeClassName="text-xs" /> },
  { key: "modified", header: "Last Modified By", render: (row) => <PersonCell small person={{ name: row.modifiedBy.name }} subtitle={row.modifiedBy.role} /> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

export default function AttributesScreen() {
  return (
    <ListCard
      columns={columns}
      rows={ATTRIBUTES}
      rowKey={(row) => row.id}
      noun="attributes"
      pageSize={8}
      searchPlaceholder="Search attributes..."
      searchText={(row) => `${row.name} ${row.type} ${row.values}`}
      filters={filters}
      toolbarEnd={
        <ToneButton tone="danger" icon="tabler:plus">
          Add Attribute
        </ToneButton>
      }
    />
  );
}
