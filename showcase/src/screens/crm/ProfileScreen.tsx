import { useState } from "react";
import { Card } from "@ds";
import { PROFILE_STATUS } from "@/data/crm/profile";
import { CoverBanner } from "./parts/profile/CoverBanner";
import { PersonalSettingsForm } from "./parts/profile/PersonalSettingsForm";
import { ProfileAbout } from "./parts/profile/ProfileAbout";
import { ProfileCard } from "./parts/profile/ProfileCard";
import { ProfileTabs, type ProfileTabItem } from "./parts/profile/ProfileTabs";
import { ProfileTimeline } from "./parts/profile/ProfileTimeline";

type ProfileTab = "about" | "timeline" | "settings";

const TABS: ProfileTabItem<ProfileTab>[] = [
  { id: "about", label: "About Me" },
  { id: "timeline", label: "Timeline" },
  { id: "settings", label: "Settings" },
];

/** Profile: capa, cartão lateral e card "My Account" com abas About Me, Timeline (padrão) e Settings. */
export default function ProfileScreen() {
  const [tab, setTab] = useState<ProfileTab>("timeline");

  return (
    <>
      <CoverBanner quote={PROFILE_STATUS} caption="– MyStatus" />
      <div className="-mt-8 grid grid-cols-1 gap-5 px-6 lg:grid-cols-3">
        <div>
          <ProfileCard />
        </div>
        <div className="lg:col-span-2">
          <Card flush>
            <div className="flex h-11.5 items-center justify-between border-b border-ds-hairline px-5">
              <h4 className="text-md font-medium">My Account</h4>
              <ProfileTabs items={TABS} value={tab} onChange={setTab} />
            </div>
            <div className="p-5">
              {tab === "about" ? <ProfileAbout /> : null}
              {tab === "timeline" ? <ProfileTimeline /> : null}
              {tab === "settings" ? <PersonalSettingsForm /> : null}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
