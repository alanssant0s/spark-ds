import { useMemo, useState } from "react";
import { Card, IconButton, TextField } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { TEAM_DEPARTMENTS, TEAM_DESIGNATIONS, TEAM_LOCATIONS, TEAM_MEMBERS, type TeamMember } from "@/data/crm/team";
import { FilterSelect } from "./parts/FilterSelect";
import { CardGridPager } from "./parts/CardGridPager";
import { TeamCard, type TeamCardLayout } from "./parts/TeamCard";
import { ToneButton } from "./parts/ToneButton";

/** Local → código ISO do país do membro. */
const LOCATION_COUNTRY: Record<string, string> = { Canada: "CA", Italy: "IT", Japan: "JP", Egypt: "EG" };

/** Departamento → palavra-chave procurada no cargo (a amostra não traz departamento). */
const DEPARTMENT_KEYWORD: Record<string, string> = {
  Engineering: "Engineer",
  Marketing: "Marketing",
  Development: "Developer",
  Data: "Data",
};

type Filters = { query: string; designation: string; location: string; department: string };
const NO_FILTERS: Filters = { query: "", designation: "", location: "", department: "" };

function matches(member: TeamMember, filters: Filters): boolean {
  const { query, designation, location, department } = filters;
  const needle = query.trim().toLowerCase();
  return (
    (needle === "" || member.name.toLowerCase().includes(needle)) &&
    (designation === "" || member.role.includes(designation)) &&
    (location === "" || member.country === LOCATION_COUNTRY[location]) &&
    (department === "" || member.role.includes(DEPARTMENT_KEYWORD[department] ?? department))
  );
}

const VIEW_BUTTONS: { layout: TeamCardLayout; icon: string; label: string }[] = [
  { layout: "grid", icon: "tabler:apps", label: "Grid view" },
  { layout: "list", icon: "tabler:list-check", label: "List view" },
];

/** Users > Contacts: filtros aplicados pelo botão Apply, alternância grade/lista e cartões com Follow. */
export default function UsersContactsScreen() {
  const [draft, setDraft] = useState<Filters>(NO_FILTERS);
  const [applied, setApplied] = useState<Filters>(NO_FILTERS);
  const [layout, setLayout] = useState<TeamCardLayout>("grid");

  const members = useMemo(() => TEAM_MEMBERS.filter((member) => matches(member, applied)), [applied]);

  const updateDraft = (patch: Partial<Filters>) => setDraft((current) => ({ ...current, ...patch }));
  const apply = () => setApplied(draft);

  return (
    <>
      <Card className="mb-5">
        <div className="grid gap-5 lg:grid-cols-3">
          <TextField
            type="search"
            value={draft.query}
            placeholder="Search contact name..."
            aria-label="Search contact name"
            leading={<Icon name="tabler:search" className="size-4" />}
            onChange={(event) => updateDraft({ query: event.target.value })}
          />
          <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
            <span className="me-3 font-semibold">Filter By:</span>
            <FilterSelect icon="tabler:user-check" placeholder="Designation" options={TEAM_DESIGNATIONS} value={draft.designation} onChange={(designation) => updateDraft({ designation })} className="w-52.5" />
            <FilterSelect icon="tabler:map-pin" placeholder="Location" options={TEAM_LOCATIONS} value={draft.location} onChange={(location) => updateDraft({ location })} className="w-33.25" />
            <FilterSelect icon="tabler:stack-2" placeholder="Department" options={TEAM_DEPARTMENTS} value={draft.department} onChange={(department) => updateDraft({ department })} className="w-41" />
            <ToneButton tone="secondary" onClick={apply}>
              Apply
            </ToneButton>
            <div className="ms-auto flex gap-1">
              {VIEW_BUTTONS.map((button) => (
                <IconButton
                  key={button.layout}
                  size="md"
                  label={button.label}
                  aria-pressed={layout === button.layout}
                  onClick={() => setLayout(button.layout)}
                  className={cn("size-9.25!", layout === button.layout ? "bg-ds-primary! text-white!" : "bg-ds-primary/15! text-ds-primary!")}
                >
                  <Icon name={button.icon} className="size-4.5" />
                </IconButton>
              ))}
            </div>
          </div>
        </div>
      </Card>
      <div className={cn("mb-5 grid grid-cols-1 gap-5", layout === "grid" ? "md:grid-cols-2 lg:grid-cols-4" : "")}>
        {members.map((member) => (
          <TeamCard key={member.id} member={member} layout={layout} />
        ))}
      </div>
      <CardGridPager />
    </>
  );
}
