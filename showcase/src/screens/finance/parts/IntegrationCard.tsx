import { Card, Tooltip, cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { Integration } from "@/data/finance/integrations";
import { OutlineActionButton } from "./OutlineActionButton";
import { TONE_SOFT, TONE_SOLID } from "./ToneBadge";

export type IntegrationCardProps = {
  integration: Integration;
  connected: boolean;
  onToggleConnect: (id: string) => void;
};

const LABEL_BASE_CLASS = "inline-flex items-center px-[8.4px] py-0.5 font-ds-text text-[10.5px] leading-normal font-semibold";

/** Selo Free (cinza) ou Premium (âmbar com medalha), no formato `badge-label`. */
function TierBadge({ tier }: { tier: Integration["tier"] }) {
  if (tier === "Free") {
    return <span className={cn(LABEL_BASE_CLASS, "bg-ds-surface-pearl text-ds-surface-tile-3")}>Free</span>;
  }
  return (
    <span className={cn(LABEL_BASE_CLASS, "gap-1", TONE_SOLID.warning)}>
      <Icon name="tabler:medal" className="size-3" />
      Premium
    </span>
  );
}

/** Cartão de integração disponível: logotipo, plano, descrição, site e ações Connect / Learn More. */
export function IntegrationCard({ integration, connected, onToggleConnect }: IntegrationCardProps) {
  return (
    <Card bodyClassName="p-5">
      <div className="mb-6.25 flex items-center justify-between">
        <span className={cn("flex size-12 items-center justify-center rounded-ds-xs", TONE_SOFT[integration.iconTone])}>
          <Icon name={integration.icon} className="size-7.5" />
        </span>
        <TierBadge tier={integration.tier} />
      </div>
      <h3 className="mb-1.25 font-ds-secondary text-[15px] font-medium text-ds-ink">{integration.name}</h3>
      <p className="mb-4 font-ds-text text-ds-caption text-ds-ink-muted-48">{integration.description}</p>
      <p className="mb-5 flex items-center gap-1.25 font-ds-text text-ds-caption text-ds-ink">
        <Icon name="tabler:world" className="size-3.5" />
        {integration.website}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          aria-pressed={connected}
          onClick={() => onToggleConnect(integration.id)}
          className={cn(
            "inline-flex h-9.25 cursor-pointer items-center justify-center gap-1.5 rounded-ds-xs border font-ds-text text-ds-caption font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
            connected ? "border-ds-success bg-transparent text-ds-success" : cn("border-transparent", TONE_SOLID.success),
          )}
        >
          {connected ? <Icon name="tabler:check" className="size-4" /> : null}
          {connected ? "Connected" : "Connect"}
        </button>
        <Tooltip content="View more information" side="top">
          <OutlineActionButton tone="secondary" trailingIcon="tabler:arrow-right">
            Learn More
          </OutlineActionButton>
        </Tooltip>
      </div>
    </Card>
  );
}
