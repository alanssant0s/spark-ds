import {
  CUSTOM_ALERTS,
  DEFAULT_ALERTS,
  DISMISS_ALERT_TEXT,
  LINK_ALERTS,
  NOTICE_ALERT,
  RICH_ALERTS,
  SOLID_ALERTS,
  type SimpleAlertSpec,
} from "../../data/ui/alerts";
import { Icon } from "@/components/Icon";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";
import { RichAlert, ToneAlert } from "./parts/ToneAlert";
import { ToneButton } from "./parts/ToneButton";

function SimpleAlerts({ alerts }: { alerts: readonly SimpleAlertSpec[] }) {
  return (
    <div className="space-y-4">
      {alerts.map(({ tone, appearance, text }) => (
        <ToneAlert key={text} tone={tone} appearance={appearance}>
          {text}
        </ToneAlert>
      ))}
    </div>
  );
}

export default function AlertsScreen() {
  return (
    <CatalogGrid>
      <CatalogSection title="Default Alert">
        <SimpleAlerts alerts={DEFAULT_ALERTS} />
      </CatalogSection>

      <CatalogSection title="Dismissing Alert with Solid Colors">
        <SimpleAlerts alerts={SOLID_ALERTS} />
      </CatalogSection>

      <CatalogSection title="Link Color">
        <div className="space-y-4">
          {LINK_ALERTS.map(({ tone, appearance, before, link, after }) => (
            <ToneAlert key={link} tone={tone} appearance={appearance} className="gap-1">
              {before}
              <a
                href="#ui-alerts"
                onClick={(event) => event.preventDefault()}
                className="font-bold underline-offset-2 hover:underline"
              >
                {link}
              </a>
              {after}
            </ToneAlert>
          ))}
        </div>
      </CatalogSection>

      <CatalogSection title="Additional Content">
        <div className="space-y-4">
          {RICH_ALERTS.map(({ tone, icon, title, body, footer }) => (
            <RichAlert key={title} tone={tone} icon={icon} title={title}>
              <p className="mb-4">{body}</p>
              {footer.kind === "text" ? (
                <>
                  <hr className="my-4 border-current/20" />
                  <p>{footer.text}</p>
                </>
              ) : (
                <ToneButton tone={tone} size="sm">
                  {footer.label}
                </ToneButton>
              )}
            </RichAlert>
          ))}
        </div>
      </CatalogSection>

      <CatalogSection title="Custom Alerts">
        <div className="space-y-4">
          {CUSTOM_ALERTS.map(({ tone, text, className, icon, dismiss }) => (
            <ToneAlert key={text} tone={tone} dismiss={dismiss} className={className}>
              {icon ? (
                <span className="flex items-center gap-3">
                  <Icon name={icon} className="text-xl" />
                  {text}
                </span>
              ) : (
                text
              )}
            </ToneAlert>
          ))}
          <div
            role="alert"
            className="flex items-center gap-5 rounded-ds-xs border-2 border-ds-surface-pearl bg-ds-surface-pearl/20 p-6"
          >
            <Icon name={NOTICE_ALERT.icon} className="size-7 text-ds-success" />
            <div className="text-ds-ink-muted-48">
              <h4 className="mb-2 text-lg">{NOTICE_ALERT.title}</h4>
              <p>{NOTICE_ALERT.body}</p>
            </div>
          </div>
        </div>
      </CatalogSection>

      <CatalogSection title="Dismiss Alerts">
        <div className="space-y-4">
          <ToneAlert tone="primary" dismiss="plain" className="border border-ds-primary">
            {DISMISS_ALERT_TEXT}
          </ToneAlert>
        </div>
      </CatalogSection>
    </CatalogGrid>
  );
}
