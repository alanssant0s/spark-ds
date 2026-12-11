import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { SOCIAL_ACHIEVEMENT, SOCIAL_POSTS, SOCIAL_PROFILE, type SocialPost } from "@/data/comms/social";
import { PaneToggle, ResponsivePane } from "./parts/ResponsivePane";
import { TEXT_2XS_CLASS } from "./parts/typography";
import { ToneButton, toneButtonClass } from "./parts/ToneButton";
import { FeedPost } from "./social/FeedPost";
import { PostComposer } from "./social/PostComposer";
import { SocialProfileNav } from "./social/SocialProfileNav";
import { SocialSidebar } from "./social/SocialSidebar";
import { Strong } from "./parts/Strong";

function AchievementCard() {
  return (
    <Card>
      <div className="text-center">
        <h1 className="mb-2.5 text-4xl" aria-hidden>
          {"\u{1F3C6}"}
        </h1>
        <h4 className="mb-1.25 text-lg font-semibold">{SOCIAL_ACHIEVEMENT.title}</h4>
        <p className="mb-5 italic text-ds-ink-muted-48">{SOCIAL_ACHIEVEMENT.message}</p>
        <div className="mb-5 flex justify-center gap-7.5">
          {SOCIAL_ACHIEVEMENT.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <h6 className={TEXT_2XS_CLASS}>{stat.label}</h6>
              <span className="font-bold">{stat.value}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-3">
          <ToneButton tone="success" look="outline" size="sm">
            <Icon name="tabler:share" />
            Share Achievement
          </ToneButton>
          <a href="#apps-social-feed" className={toneButtonClass({ tone: "primary", size: "sm" })}>
            <Icon name="tabler:user" />
            View Profile
          </a>
        </div>
      </div>
    </Card>
  );
}

export default function SocialFeedScreen() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [navOpen, setNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("feed");

  const addPost = (text: string) =>
    setPosts((current) => [{ id: `local-${current.length}`, kind: "text", author: SOCIAL_PROFILE.name, postedAgo: "just now", text }, ...current]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <ResponsivePane title="Social" open={navOpen} onClose={() => setNavOpen(false)} className="lg:sticky lg:top-22 lg:self-start">
        <SocialProfileNav
          activeId={activeNav}
          onSelect={(id) => {
            setActiveNav(id);
            setNavOpen(false);
          }}
        />
      </ResponsivePane>

      <div className="flex flex-col gap-5 lg:col-span-2">
        <div className="lg:hidden">
          <PaneToggle label="Open navigation" onClick={() => setNavOpen(true)} />
        </div>
        <PostComposer onPost={addPost} />
        {[...posts, ...SOCIAL_POSTS].map((post, index) => (
          <div key={post.id} className="flex flex-col gap-5">
            <FeedPost post={post} />
            {index === posts.length + SOCIAL_POSTS.length - 1 ? <AchievementCard /> : null}
          </div>
        ))}
        <div className="flex items-center justify-center gap-2.5 p-5">
          <Strong>Loading...</Strong>
          <Icon name="tabler:loader-2" className="size-4 animate-spin text-ds-danger" />
        </div>
      </div>

      <SocialSidebar />
    </div>
  );
}
