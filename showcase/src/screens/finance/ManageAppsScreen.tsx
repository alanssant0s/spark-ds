import { useState } from "react";
import {
  AUTHORIZED_APPS,
  FREE_INTEGRATION_LIMIT,
  INTEGRATIONS,
  INTEGRATION_INITIAL_PAGE,
  INTEGRATION_PAGE_COUNT,
} from "@/data/finance/integrations";
import { AuthorizedAppCard } from "./parts/AuthorizedAppCard";
import { IntegrationCard } from "./parts/IntegrationCard";
import { NumberedPager } from "./parts/NumberedPager";

export default function ManageAppsScreen() {
  const [authorized, setAuthorized] = useState(AUTHORIZED_APPS);
  const [connectedIds, setConnectedIds] = useState<ReadonlySet<string>>(new Set());
  const [page, setPage] = useState(INTEGRATION_INITIAL_PAGE);

  const toggleConnect = (id: string) =>
    setConnectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      <div className="mb-5">
        <h2 className="mb-1.25 font-ds-secondary text-base font-medium text-ds-ink">Authorized Apps</h2>
        <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">
          You’re currently using <strong className="font-semibold">{`${authorized.length} of ${FREE_INTEGRATION_LIMIT}`}</strong> free integrations. Upgrade to{" "}
          <a href="#apps-manage" className="text-ds-primary underline">
            PRO
          </a>{" "}
          to unlock more integrations and supercharge your workflow.
        </p>
      </div>

      <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {authorized.map((app) => (
          <AuthorizedAppCard key={app.id} app={app} onRemove={(id) => setAuthorized((current) => current.filter((item) => item.id !== id))} />
        ))}
      </div>

      <div className="py-2.5 text-center">
        <h2 className="mb-1.25 font-ds-secondary text-base font-medium text-ds-ink">Explore More Integrations</h2>
        <p className="mb-5 font-ds-text text-ds-caption text-ds-ink-muted-48">Discover over 200 integrations to enhance your workflow</p>
      </div>

      <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {INTEGRATIONS.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} connected={connectedIds.has(integration.id)} onToggleConnect={toggleConnect} />
        ))}
      </div>

      <NumberedPager page={page} pageCount={INTEGRATION_PAGE_COUNT} onPageChange={setPage} />
    </div>
  );
}
