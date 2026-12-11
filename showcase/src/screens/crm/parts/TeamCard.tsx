import { useState } from "react";
import { cn } from "@ds/lib/cn";
import { Card } from "@ds";
import type { TeamMember } from "@/data/crm/team";
import { Icon } from "@/components/Icon";
import { BigAvatar } from "./BigAvatar";
import { FlagIcon } from "./FlagIcon";
import { PlainLink } from "./PlainLink";
import { ToneBadge } from "./ToneBadge";
import { ToneButton } from "./ToneButton";

export type TeamCardLayout = "grid" | "list";

function Stats({ member }: { member: TeamMember }) {
  const items = [
    { label: "Posts", value: member.posts },
    { label: "Followers", value: member.followers },
    { label: "Followings", value: member.followings },
  ];
  return (
    <div className="flex justify-between text-center">
      {items.map((item) => (
        <div key={item.label}>
          <h5 className="text-sm">{item.value}</h5>
          <span className="text-ds-ink-muted-48">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

const DIVIDER = "border-0 border-t border-dashed border-ds-hairline";

/** Cartão de pessoa de `Users > Contacts`: botão Follow alterna o estado localmente. */
export function TeamCard({ member, layout }: { member: TeamMember; layout: TeamCardLayout }) {
  const [following, setFollowing] = useState(false);
  const isList = layout === "list";

  return (
    <Card flush>
      <div className={cn("p-5", isList ? "flex flex-wrap items-center gap-x-8 gap-y-4" : "text-center")}>
        <div className={cn(isList ? "flex min-w-0 flex-1 items-center gap-4" : "")}>
          <BigAvatar name={member.name} {...member.avatar} size="xl" className={isList ? "" : "mx-auto"} />
          <div className="min-w-0">
            <h5 className={cn("flex items-center gap-1.5 text-ds-card-title", isList ? "" : "mt-3 justify-center")}>
              <PlainLink className="font-semibold">{member.name}</PlainLink>
              <FlagIcon code={member.country} label={member.country} />
            </h5>
            <span className="text-xs text-ds-ink-muted-48">{member.role}</span>
            <div>
              <ToneBadge tone={member.badge.tone} variant="solid" padding="plain" className="my-1.5">
                {member.badge.label}
              </ToneBadge>
            </div>
            <span className="text-ds-ink-muted-48">
              {`${member.handle} |`} <PlainLink className="text-ds-danger">{member.website}</PlainLink>
            </span>
          </div>
        </div>
        <div className={cn("flex gap-2", isList ? "" : "mt-5 justify-center")}>
          <ToneButton tone="primary" size="sm">
            Message
          </ToneButton>
          <ToneButton
            tone="secondary"
            variant={following ? "solid" : "outline"}
            size="sm"
            aria-pressed={following}
            onClick={() => setFollowing((current) => !current)}
          >
            {following ? "Following" : "Follow"}
          </ToneButton>
        </div>
        {isList ? (
          <div className="min-w-64">
            <Stats member={member} />
          </div>
        ) : (
          <>
            <hr className={cn(DIVIDER, "my-5")} />
            <Stats member={member} />
            <hr className={cn(DIVIDER, "mt-5 mb-4")} />
            <div className="flex items-center justify-end gap-1.5 text-xs text-ds-ink-muted-48">
              <Icon name="tabler:refresh" />
              {`Updated ${member.updated}`}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
