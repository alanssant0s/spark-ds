import { Card, DropdownMenu, IconButton } from "@ds";
import { Icon } from "@/components/Icon";
import { PROFILE_FACTS, PROFILE_SKILLS, PROFILE_SOCIALS, type ProfileFact } from "@/data/crm/profile";
import { BigAvatar } from "../BigAvatar";
import { FlagIcon } from "../FlagIcon";
import { PlainLink } from "../PlainLink";
import { TONE_SOLID } from "../tone";
import { ToneBadge } from "../ToneBadge";
import { cn } from "@ds/lib/cn";

const MENU_ITEMS = [
  { id: "edit", label: "Edit profile", onSelect: () => undefined },
  { id: "report", label: "Report", danger: true, onSelect: () => undefined },
];

function Fact({ fact }: { fact: ProfileFact }) {
  const value =
    fact.emphasis === "link" ? (
      <PlainLink className="font-semibold text-ds-primary">{fact.value}</PlainLink>
    ) : fact.emphasis === "strong" ? (
      <span className="font-semibold text-ds-ink">{fact.value}</span>
    ) : (
      fact.value
    );
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-ds-full bg-ds-surface-pearl">
        <Icon name={fact.icon} className="size-4.5" />
      </span>
      <p className="text-sm">
        {fact.prefix ? `${fact.prefix} ` : null}
        {value}
      </p>
    </div>
  );
}

/** Cartão lateral do perfil: identidade, fatos, redes sociais e habilidades. */
export function ProfileCard() {
  return (
    <Card>
      <div className="mb-7.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <BigAvatar name="Miguel Alves" photo="user-1" size="xl" />
          <div>
            <div className="flex items-center gap-3">
              <h4 className="text-md">
                <PlainLink>Miguel Alves</PlainLink>
              </h4>
              <FlagIcon code="US" label="US" className="rounded-ds-full" />
            </div>
            <p className="mb-3 text-sm text-ds-ink-muted-48">Senior Developer</p>
            <ToneBadge tone="neutral" padding="label">Team Lead</ToneBadge>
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
      <div className="flex flex-col gap-3">
        {PROFILE_FACTS.map((fact) => (
          <Fact key={fact.icon} fact={fact} />
        ))}
      </div>
      <div className="mt-7.5 mb-3 flex flex-wrap items-center gap-3 md:justify-center">
        {PROFILE_SOCIALS.map((social) => (
          <a
            key={social.id}
            href="#!"
            aria-label={social.label}
            onClick={(event) => event.preventDefault()}
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-ds-full transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
              TONE_SOLID[social.tone],
            )}
          >
            <Icon name={social.icon} className="size-4.5" />
          </a>
        ))}
      </div>
      <h4 className="mt-7.5 mb-4 font-semibold">Skills</h4>
      <div className="flex flex-wrap gap-1.5">
        {PROFILE_SKILLS.map((skill) => (
          <PlainLink
            key={skill}
            className="inline-flex h-8 items-center rounded-ds-xs bg-ds-surface-pearl px-3 font-ds-text text-xs font-medium text-ds-ink hover:text-ds-primary"
          >
            {skill}
          </PlainLink>
        ))}
      </div>
    </Card>
  );
}
