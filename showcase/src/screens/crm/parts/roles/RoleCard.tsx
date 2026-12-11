import type { ReactNode } from "react";
import { Card, DropdownMenu, IconButton, type DropdownItem } from "@ds";
import { Icon } from "@/components/Icon";
import type { RoleCard as RoleCardData } from "@/data/crm/roles";
import { BigAvatar } from "../BigAvatar";

export type RoleCardProps = {
  role: RoleCardData;
  menuItems: DropdownItem[];
  /** Botão do canto inferior direito ("Details" ou "Edit Role"). */
  footerAction: ReactNode;
};

/** Quantas fotos aparecem na pilha antes do chip "+N" (o total real vem de `totalUsers`). */
const MAX_VISIBLE_MEMBERS = 5;

/** Pilha de fotos; quando há mais usuários que fotos cabem, troca a última vaga pelo chip "+N". */
function MemberStack({ role }: { role: RoleCardData }) {
  const overflow = role.totalUsers > MAX_VISIBLE_MEMBERS ? role.totalUsers - (MAX_VISIBLE_MEMBERS - 1) : 0;
  const visible = role.members.slice(0, overflow > 0 ? MAX_VISIBLE_MEMBERS - 1 : MAX_VISIBLE_MEMBERS);
  return (
    <div className="mb-5 flex items-center -space-x-2">
      {visible.map((member) => (
        <BigAvatar
          key={member}
          name={member}
          photo={member}
          size="xs"
          className="size-8 transition-transform duration-200 hover:-translate-y-1"
        />
      ))}
      {overflow > 0 ? (
        <span className="inline-flex size-8 items-center justify-center rounded-ds-full bg-ds-primary font-ds-text text-sm font-bold text-white">
          {`+${overflow}`}
        </span>
      ) : null}
    </div>
  );
}

/** Cartão de papel: ícone, responsabilidades, pilha de avatares e rodapé com ação. */
export function RoleCard({ role, menuItems, footerAction }: RoleCardProps) {
  return (
    <Card className="relative overflow-hidden" bodyClassName="relative">
      <img
        src={`${import.meta.env.BASE_URL}images/auth-card-bg.svg`}
        alt=""
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 size-45"
      />
      <div className="relative mb-7.5 flex items-start">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-ds-md bg-ds-primary/15 text-ds-primary">
          <Icon name={role.icon} className="size-6" />
        </span>
        <div className="ml-6 min-w-0">
          <h5 className="mb-1.25 text-sm">{role.name}</h5>
          <p className="text-ds-ink-muted-48">{role.description}</p>
        </div>
        <div className="ml-auto">
          <DropdownMenu
            trigger={
              <IconButton label={`Options for ${role.name}`} size="md">
                <Icon name="tabler:dots-vertical" className="size-5" />
              </IconButton>
            }
            items={menuItems}
          />
        </div>
      </div>
      <ul className="relative mb-5 flex list-none flex-col gap-3 p-0">
        {role.responsibilities.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <Icon name="tabler:check" className="size-4 text-ds-success" />
            {item}
          </li>
        ))}
      </ul>
      <p className="relative mb-3 text-sm text-ds-ink-muted-48">{`Total ${role.totalUsers} users`}</p>
      <div className="relative">
        <MemberStack role={role} />
      </div>
      <div className="relative flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-ds-ink-muted-48">
          <Icon name="tabler:clock" className="size-3.5" />
          {`Updated ${role.updated}`}
        </span>
        {footerAction}
      </div>
    </Card>
  );
}

const ROLE_ACTION_CLASS =
  "inline-flex cursor-pointer items-center h-8 rounded-ds-full border border-ds-primary bg-transparent px-3 font-ds-text text-xs font-medium text-ds-primary no-underline transition-colors hover:bg-ds-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";

/** Botão em contorno arredondado do rodapé; vira link quando recebe `href`. */
export function RoleFooterAction({ label, href, onClick }: { label: string; href?: string; onClick?: () => void }) {
  if (href) {
    return (
      <a href={href} className={ROLE_ACTION_CLASS}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={ROLE_ACTION_CLASS}>
      {label}
    </button>
  );
}
