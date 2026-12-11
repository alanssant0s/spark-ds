import { Card } from "@ds";
import type { TeamMember } from "@/data/pages/about";
import { PortraitPlaceholder } from "./PortraitPlaceholder";
import { toneAt } from "./tones";

export type TeamCardProps = {
  member: TeamMember;
  index: number;
};

export function TeamCard({ member, index }: TeamCardProps) {
  return (
    <Card className="h-full" bodyClassName="text-center">
      <PortraitPlaceholder
        name={member.name}
        tone={toneAt(index)}
        className="mx-auto mb-5 size-37.5 text-4xl"
      />
      <h4 className="mb-1.25 text-base text-ds-ink-muted-80">{member.name}</h4>
      <p className="text-ds-body italic text-ds-ink-muted-48">{member.role}</p>
    </Card>
  );
}
