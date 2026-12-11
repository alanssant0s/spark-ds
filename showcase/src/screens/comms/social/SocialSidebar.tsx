import { useState } from "react";
import { Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import {
  SOCIAL_ACTIVITY,
  SOCIAL_MENTIONS,
  SOCIAL_REQUESTS,
  SOCIAL_TRENDING,
  type SocialRequest,
} from "@/data/comms/social";
import { TEXT_2XS_CLASS } from "../parts/typography";
import { CoverPlaceholder } from "../parts/CoverPlaceholder";
import { IconTipButton } from "../parts/IconTipButton";
import { ToneBadge } from "../parts/ToneBadge";
import { UserAvatar, TONE_BG_CLASS } from "../parts/UserAvatar";
import { Strong } from "../parts/Strong";

const noop = () => undefined;

const menuTrigger = (label: string) => <IconTipButton icon="tabler:dots-vertical" label={label} look="plain" />;
const menuItems = (labels: readonly string[]) => labels.map((label) => ({ id: label, label, onSelect: noop }));

function ActivityCard() {
  return (
    <Card>
      <div className="mb-5 flex items-center justify-between">
        <h5 className="text-ds-body">Activity</h5>
        <a href="#apps-social-feed" className="text-ds-caption hover:text-ds-primary">
          See all
        </a>
      </div>
      <div className="mb-5">
        <small className="uppercase text-ds-ink-muted-48">Stories About You</small>
        <div className="mt-2.5 flex items-center">
          <span className="me-2.5">
            <UserAvatar name="Mentions" size="sm" tone="info" />
          </span>
          <div>
            <Strong>{SOCIAL_MENTIONS.title}</Strong>
            <br />
            <span className={`${TEXT_2XS_CLASS} text-ds-ink-muted-48`}>{SOCIAL_MENTIONS.subtitle}</span>
          </div>
        </div>
      </div>
      <span className="text-ds-fine-print font-bold uppercase text-ds-ink-muted-48">New</span>
      <ul className="mt-2.5">
        {SOCIAL_ACTIVITY.map((item) => (
          <li key={item.id} className="flex items-center py-1.25">
            <span className="me-2.5">
              <UserAvatar name={item.user} size="md" />
            </span>
            <div className="grow">
              <Strong>{item.user}</Strong> {item.action}
              <br />
              <span className="text-ds-fine-print text-ds-ink-muted-48">{item.ago}</span>
            </div>
            {item.kind === "follow" ? (
              <Icon name="tabler:user-plus" className="size-5 text-ds-primary" />
            ) : (
              <span aria-hidden className="size-8 rounded-ds-xs bg-ds-canvas-parchment" />
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function TrendingCard() {
  return (
    <Card
      title="Trending"
      actions={
        <DropdownMenu align="right" items={menuItems(["Refresh Feed", "Manage Topics", "Report issue"])} trigger={menuTrigger("Trending options")} />
      }
    >
      <div className="flex flex-col gap-5">
        {SOCIAL_TRENDING.map((item) => (
          <div key={item.id} className="flex items-start">
            <Icon name="tabler:trending-up" className="me-2.5 mt-1.25 shrink-0 text-sm text-ds-primary" />
            <a href="#apps-social-feed" className="hover:text-ds-primary">
              <Strong>{item.topic}</Strong> {item.headline}
            </a>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RequestRow({ request, isLast }: { request: SocialRequest; isLast: boolean }) {
  return (
    <div className={["flex items-center justify-between gap-2", isLast ? "" : "mb-5"].join(" ")}>
      <div className="flex items-start">
        <span className="me-2.5 shrink-0">
          {request.person ? (
            <UserAvatar name={request.person} size="xs" />
          ) : request.icon ? (
            <span className={["flex size-6 items-center justify-center rounded-ds-full text-ds-on-primary", TONE_BG_CLASS[request.icon.tone]].join(" ")}>
              <Icon name={request.icon.name} className="size-3.5" />
            </span>
          ) : null}
        </span>
        <div>
          <p className="mb-1.25">
            <Strong>{request.title}</Strong> {request.text}{" "}
            <ToneBadge tone={request.badge.tone} className="ms-1.25">
              {request.badge.label}
            </ToneBadge>
          </p>
          <small className="text-ds-fine-print text-ds-ink-muted-48">{request.ago}</small>
        </div>
      </div>
      <button
        type="button"
        className="shrink-0 cursor-pointer rounded-ds-sm border border-ds-hairline px-1.25 text-ds-fine-print font-medium hover:border-ds-primary hover:text-ds-primary"
      >
        {request.action}
      </button>
    </div>
  );
}

function RequestsCard() {
  const [requests, setRequests] = useState<SocialRequest[]>(SOCIAL_REQUESTS);
  return (
    <Card
      title="Requests"
      actions={
        <DropdownMenu
          align="right"
          items={[
            { id: "read", label: "Mark All as Read", onSelect: noop },
            { id: "clear", label: "Clear All", onSelect: () => setRequests([]) },
          ]}
          trigger={menuTrigger("Requests options")}
        />
      }
    >
      {requests.length === 0 ? <p className="text-ds-ink-muted-48">No pending requests.</p> : null}
      {requests.map((request, index) => (
        <RequestRow key={request.id} request={request} isLast={index === requests.length - 1} />
      ))}
    </Card>
  );
}

function FeaturedVideoCard() {
  return (
    <Card
      title="Featured Video For You"
      actions={<DropdownMenu align="right" items={menuItems(["Watch leter", "Report video"])} trigger={menuTrigger("Video options")} />}
    >
      <div className="aspect-video overflow-hidden rounded-ds-sm">
        <CoverPlaceholder tone="secondary" label="Featured video" className="flex items-center justify-center">
          <Icon name="tabler:player-play-filled" className="mx-auto size-12 text-ds-on-primary/90" />
        </CoverPlaceholder>
      </div>
    </Card>
  );
}

/** Coluna direita do feed: atividade, trending, pedidos e vídeo em destaque. */
export function SocialSidebar() {
  return (
    <div className="flex flex-col gap-5">
      <ActivityCard />
      <TrendingCard />
      <RequestsCard />
      <FeaturedVideoCard />
    </div>
  );
}
