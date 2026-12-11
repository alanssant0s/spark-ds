import { useState } from "react";
import { Card, ProgressBar, Switch, cn } from "@ds";
import { OutlineActionButton } from "./OutlineActionButton";
import { Icon } from "@/components/Icon";
import type { AuthorizedApp } from "@/data/finance/integrations";
import { TONE_SOFT, ToneBadge } from "./ToneBadge";

/** Selo arredondado das informações de conexão (`badge rounded-full px-2.5 py-1.25`). */
const PILL_CLASS = "rounded-full! px-2.5! py-1.25!";

export type AuthorizedAppCardProps = {
  app: AuthorizedApp;
  onRemove: (id: string) => void;
};

function InfoLabel({ children }: { children: string }) {
  return <p className="font-ds-text text-[11px] leading-normal font-bold text-ds-ink-muted-48 uppercase">{children}</p>;
}

/** Cartão de integração já autorizada: ativar/desativar, selos, conta, última sincronização e cota. */
export function AuthorizedAppCard({ app, onRemove }: AuthorizedAppCardProps) {
  const [enabled, setEnabled] = useState(true);

  return (
    <Card bodyClassName="p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-5">
          <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-ds-xs", TONE_SOFT[app.iconTone])}>
            <Icon name={app.icon} className="size-7" />
          </span>
          <div className="min-w-0">
            <h3 className="mb-1.25 font-ds-secondary text-[15px] font-medium text-ds-ink">{app.name}</h3>
            <p className="mb-0.5 font-ds-text text-ds-caption text-ds-ink-muted-48">{app.description}</p>
          </div>
        </div>
        <Switch checked={enabled} onCheckedChange={setEnabled} aria-label={`${app.name} integration`} />
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2.5">
        <ToneBadge tone="neutral" variant="soft" className={`${PILL_CLASS} bg-ds-surface-pearl! text-ds-primary!`}>
          {app.plan}
        </ToneBadge>
        <ToneBadge tone="success" variant="soft" className={PILL_CLASS}>
          Connected
        </ToneBadge>
        <ToneBadge tone="info" variant="soft" className={PILL_CLASS}>
          {app.syncLabel}
        </ToneBadge>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-5 font-ds-text text-ds-caption text-ds-ink">
        <div>
          <InfoLabel>Connected Account</InfoLabel>
          <span>{app.account}</span>
        </div>
        <div>
          <InfoLabel>Last Sync</InfoLabel>
          <span>{app.lastSync}</span>
        </div>
      </div>

      <div className="mb-5">
        <div className="mb-2.5 flex justify-between">
          <span className="font-ds-text text-xs font-bold text-ds-ink">Usage</span>
          <small className="font-ds-text text-[85%] font-bold text-ds-success">{`${app.usagePercent}% of quota`}</small>
        </div>
        <ProgressBar value={app.usagePercent} tone="success" label={`${app.name} quota usage`} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <OutlineActionButton tone="danger" onClick={() => onRemove(app.id)}>
          Remove
        </OutlineActionButton>
        <OutlineActionButton tone="primary">Details</OutlineActionButton>
      </div>
    </Card>
  );
}
