import { Badge, Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { PROFILE_MENU, type ProfileCardData } from "@/data/dashboards/widgetsMixed";
import { CardMenu } from "../CardMenu";
import { Flag } from "../Flag";
import { SOLID_BG } from "../tones";
import { UserAvatar } from "../UserAvatar";

/** Cartão de contato: avatar com nota, dados de contato e ação "View Profile". */
export function ProfileCard({ profile }: { profile: ProfileCardData }) {
  const contacts = [
    { icon: "tabler:mail", text: profile.email },
    { icon: "tabler:phone", text: profile.phone },
    { icon: "tabler:map-pin", text: profile.city },
    { icon: "tabler:link", text: profile.site, link: true },
  ];
  return (
    <Card className="h-full">
      <div className="mb-7.5 flex items-center gap-5">
        <div className="relative shrink-0">
          <UserAvatar name={profile.name} size="lg" className="size-18!" />
          <span className={`absolute end-0 bottom-0 inline-flex items-center justify-center rounded-full p-1.25 ${SOLID_BG[profile.ratingTone]}`}>
            <Icon name="tabler:star" />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h5 className="mb-1.25 flex items-center gap-2.5 font-ds-secondary leading-normal font-medium text-ds-ink">
            {profile.name}
            <Flag code={profile.flag} label={profile.flag.toUpperCase()} className="size-4" />
          </h5>
          <p className="mb-1.25 text-ds-ink-muted-48">{profile.role}</p>
          <Badge tone="neutral">{profile.label}</Badge>
        </div>
        <CardMenu items={PROFILE_MENU} label={`${profile.name} options`} />
      </div>
      <ul className="m-0 mb-7.5 list-none space-y-2.5 p-0 text-ds-ink-muted-48">
        {contacts.map((contact) => (
          <li key={contact.icon} className="flex items-center gap-2.5">
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ds-surface-pearl text-ds-ink">
              <Icon name={contact.icon} />
            </span>
            <h5 className={`font-ds-secondary text-sm leading-normal font-medium ${contact.link ? "text-ds-primary" : "text-ds-ink"}`}>{contact.text}</h5>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
          <Icon name="tabler:refresh" />
          {profile.updated}
        </span>
        <Button variant="pearl" size="sm" className="rounded-full text-ds-primary">
          View Profile
        </Button>
      </div>
    </Card>
  );
}
