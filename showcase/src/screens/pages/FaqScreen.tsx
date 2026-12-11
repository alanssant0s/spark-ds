import { Icon } from "@/components/Icon";
import { FAQ_GROUPS, FAQ_INTRO } from "@/data/pages/faq";
import { ActionLink } from "./parts/ActionLink";
import { FaqGroupCard } from "./parts/FaqGroupCard";

export default function FaqScreen() {
  return (
    <div className="mx-auto 2xl:w-5/6">
      <div className="mb-18 text-center">
        <div className="mb-5 flex justify-center">
          <Icon name="tabler:help-hexagon" className="size-7 text-ds-primary" />
        </div>
        <h3 className="mb-2.5 font-ds-text text-xl font-semibold text-ds-ink">{FAQ_INTRO.title}</h3>
        <p className="mx-auto mb-7.5 max-w-130 font-ds-text text-ds-body text-ds-ink-muted-48">
          {FAQ_INTRO.description}
        </p>
        <div className="flex items-center justify-center gap-3">
          <ActionLink tone="success" href={`mailto:${FAQ_INTRO.supportEmail}`}>
            <Icon name="tabler:mail" className="text-base" />
            Contact Support
          </ActionLink>
          <ActionLink tone="primary" href={FAQ_INTRO.tweetUrl} target="_blank" rel="noreferrer">
            <Icon name="tabler:brand-x" className="text-sm" />
            Tweet to Us
          </ActionLink>
        </div>
      </div>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        {FAQ_GROUPS.map((group) => (
          <FaqGroupCard key={group.id} group={group} />
        ))}
      </div>
    </div>
  );
}
