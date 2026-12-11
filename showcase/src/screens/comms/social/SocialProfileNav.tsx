import { Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import {
  SOCIAL_CATEGORIES,
  SOCIAL_NAV,
  SOCIAL_PROFILE,
  SOCIAL_PROFILE_MENU,
  SOCIAL_PROFILE_MENU_DANGER,
} from "@/data/comms/social";
import { IconTipButton } from "../parts/IconTipButton";
import { NavListItem } from "../parts/NavListItem";
import { ToneBadge } from "../parts/ToneBadge";
import { UserAvatar } from "../parts/UserAvatar";

const noop = () => undefined;

/** Cor do ícone de cada categoria, na ordem em que o Spark as lista. */
const CATEGORY_ICON_CLASS = ["text-ds-primary", "text-ds-success", "text-ds-danger", "text-ds-info"] as const;

const MENU_ITEMS = [
  ...SOCIAL_PROFILE_MENU.map((label) => ({ id: label, label, onSelect: noop })),
  { id: "edit-profile", label: "Edit Profile", onSelect: noop, dividerBefore: true },
  ...SOCIAL_PROFILE_MENU_DANGER.map((label) => ({ id: label, label, onSelect: noop, danger: true })),
];

/** Painel de perfil + navegação da esquerda do feed (fica em um Drawer abaixo de `lg`). */
export function SocialProfileNav({ activeId, onSelect }: { activeId: string; onSelect: (id: string) => void }) {
  return (
    <Card>
      <div className="mb-5 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <UserAvatar name={SOCIAL_PROFILE.name} size="profile" shape="rounded" tone="danger" />
          <div>
            <h5 className="flex items-center text-ds-body">
              <a href="#apps-social-feed" className="hover:text-ds-primary">
                {SOCIAL_PROFILE.name}
              </a>
              <img src={`${import.meta.env.BASE_URL}images/flags/${SOCIAL_PROFILE.countryIso}.svg`} alt={SOCIAL_PROFILE.countryName} className="ms-2.5 size-4 rounded-ds-full" />
            </h5>
            <p className="text-ds-ink-muted-48">{SOCIAL_PROFILE.role}</p>
          </div>
        </div>
        <DropdownMenu
          align="right"
          items={MENU_ITEMS}
          trigger={<IconTipButton icon="tabler:dots-vertical" label="Profile actions" look="plain" />}
        />
      </div>
      <nav aria-label="Social">
        {SOCIAL_NAV.map((item) => (
          <NavListItem
            key={item.id}
            variant="social"
            icon={item.icon}
            label={item.label}
            active={item.id === activeId}
            onClick={() => onSelect(item.id)}
            trailing={item.count ? <ToneBadge tone={item.countTone ?? "primary"} variant="soft">{item.count}</ToneBadge> : undefined}
          />
        ))}
        <div className="mt-2.5 px-3.5 py-2.25 font-semibold">Categories</div>
        {SOCIAL_CATEGORIES.map((category, index) => (
          <NavListItem key={category} variant="social" icon="tabler:tag" iconClassName={CATEGORY_ICON_CLASS[index % CATEGORY_ICON_CLASS.length]} label={category} onClick={noop} />
        ))}
      </nav>
    </Card>
  );
}
