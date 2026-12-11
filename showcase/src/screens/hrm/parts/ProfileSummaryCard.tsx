import { Badge, Card, DropdownMenu, IconButton, Text } from "@ds";
import { Icon } from "@/components/Icon";
import { PROFILE_FACTS, PROFILE_HEADER } from "@/data/hrm/profile";
import { PersonAvatar } from "./PersonAvatar";

const MENU_ITEMS = [
  { id: "edit", label: "Edit Profile", onSelect: () => undefined },
  { id: "report", label: "Report", onSelect: () => undefined, danger: true },
];

/** Cartão lateral do perfil: avatar, cargo, selo e lista de fatos com ícone. */
export function ProfileSummaryCard() {
  return (
    <Card>
      <div className="mb-7 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <PersonAvatar name={PROFILE_HEADER.name} size="lg" />
          <div>
            <h3 className="font-ds-text text-ds-body font-medium! text-ds-ink">{PROFILE_HEADER.name}</h3>
            <Text variant="caption" tone="muted-48" as="p" className="mb-3">
              {PROFILE_HEADER.role}
            </Text>
            <Badge tone="neutral" size="dense">
              {PROFILE_HEADER.badge}
            </Badge>
          </div>
        </div>
        <DropdownMenu
          trigger={
            <IconButton label="Profile options" size="md">
              <Icon name="tabler:dots-vertical" className="size-5" />
            </IconButton>
          }
          items={MENU_ITEMS}
        />
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {PROFILE_FACTS.map((fact) => (
          <li key={fact.prefix} className="flex items-center gap-3">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-ds-md bg-ds-surface-pearl text-ds-secondary">
              <Icon name={fact.icon} className="size-5" />
            </span>
            <p className="m-0 font-ds-text text-ds-caption text-ds-ink">
              {fact.prefix}{" "}
              {fact.href ? (
                <a href={fact.href} className="font-semibold text-ds-primary">
                  {fact.value}
                </a>
              ) : (
                <span className="font-semibold">{fact.value}</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
