import { Card } from "@ds";
import { PROFILE_ABOUT, PROFILE_SECTIONS } from "@/data/hrm/profile";
import { DetailGridCard } from "./parts/DetailGridCard";
import { ProfileSummaryCard } from "./parts/ProfileSummaryCard";

export default function StaffProfileScreen() {
  return (
    <div className="grid grid-cols-1 items-start gap-x-5 gap-y-4 px-3 xl:grid-cols-[1fr_2.05fr]">
      <ProfileSummaryCard />
      <div className="flex min-w-0 flex-col gap-6">
        <Card title="About Employee">
          <p className="m-0 font-ds-text text-ds-body text-ds-ink">
            <span className="font-medium">{PROFILE_ABOUT.name}</span> is a passionate and results-driven{" "}
            <span className="font-semibold text-ds-primary">{PROFILE_ABOUT.position}</span> {PROFILE_ABOUT.intro}
          </p>
          <p className="m-0 mt-5 font-ds-text text-ds-body text-ds-ink">{PROFILE_ABOUT.closing}</p>
        </Card>
        {PROFILE_SECTIONS.map((section) => (
          <DetailGridCard key={section.title} section={section} />
        ))}
      </div>
    </div>
  );
}
