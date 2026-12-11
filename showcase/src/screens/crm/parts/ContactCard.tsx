import { Card } from "@ds";
import type { CrmContact } from "@/data/crm/contacts";
import { Icon } from "@/components/Icon";
import { BigAvatar } from "./BigAvatar";
import { CardFooterBar } from "./CardFooterBar";
import { PlainLink } from "./PlainLink";
import { ToneBadge } from "./ToneBadge";

function ContactLine({ icon, children }: { icon: string; children: string }) {
  return (
    <p className="mb-1.25 flex items-center gap-2.5 font-ds-text text-ds-caption last:mb-0">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-ds-full bg-ds-surface-pearl">
        <Icon name={icon} className="size-3.5" />
      </span>
      <PlainLink className="min-w-0 truncate">{children}</PlainLink>
    </p>
  );
}

/** Cartão de contato do CRM: avatar, status, e-mail, telefone, tags e três indicadores no rodapé. */
export function ContactCard({ contact }: { contact: CrmContact }) {
  return (
    <Card flush>
      <div className="flex gap-5 p-5">
        <BigAvatar name={contact.name} {...contact.avatar} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h5 className="truncate text-sm">
              <PlainLink className="font-semibold">{contact.name}</PlainLink>
            </h5>
            <ToneBadge tone={contact.status.tone} variant="solid">
              {contact.status.label}
            </ToneBadge>
          </div>
          <p className="mb-5 font-ds-text text-xs text-ds-ink-muted-48">{contact.role}</p>
          <div className="mb-2.5">
            <ContactLine icon="tabler:mail">{contact.email}</ContactLine>
            <ContactLine icon="tabler:phone">{contact.phone}</ContactLine>
          </div>
          <div className="flex flex-wrap items-center gap-1.25">
            {contact.tags.map((tag) => (
              <ToneBadge key={tag.label} tone={tag.tone} variant="tint">
                {tag.label}
              </ToneBadge>
            ))}
          </div>
        </div>
      </div>
      <CardFooterBar className="flex items-center justify-between gap-3">
        {contact.metrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <h5 className="text-sm">{metric.value}</h5>
            <span className="text-ds-ink-muted-48">{metric.label}</span>
          </div>
        ))}
      </CardFooterBar>
    </Card>
  );
}
