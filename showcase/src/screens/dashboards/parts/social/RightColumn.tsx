import { Badge, Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { POST_MENU, POSTS, SHORT_POST_MENU, TRAIL_COMMENTS_DETAILED, WORKSHOP_TILES } from "@/data/dashboards/social";
import { CardMenu } from "../CardMenu";
import { CommentThread } from "./CommentThread";
import { GalleryPhoto } from "./GalleryPhoto";
import { PostActions } from "./PostActions";
import { PostCard } from "./PostCard";
import { PostHeader } from "./PostHeader";
import { PhotoGrid, PollVote, PostText, QuoteBlock, VideoGrid } from "./postBodies";
import { AchievementCard, CreatePostCard } from "./cards";

/** Menu sobreposto ao canto da capa (cartões com imagem de topo). */
function CoverMenu({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  return (
    <div className="absolute end-3 top-3">
      <CardMenu items={items} label={label} />
    </div>
  );
}

/** Coluna da direita do feed (9 cartões, na ordem do original). */
export function RightColumn() {
  const { seasons, trails, eventCover, timelapse, communityPoll, sunset, inspiration } = POSTS;
  return (
    <div className="flex flex-col gap-5">
      <CreatePostCard />
      <AchievementCard />

      <PostCard author={seasons.author} menu={POST_MENU}>
        <PostText>{seasons.text}</PostText>
        <PhotoGrid layout="stack" />
      </PostCard>

      <Card flush>
        <div className="p-5">
          <PostHeader author={{ ...trails.author, postedAt: "about 30 minutes ago" }} menu={POST_MENU} />
          <QuoteBlock variant="bordered" text={trails.quote} />
        </div>
        <CommentThread comments={TRAIL_COMMENTS_DETAILED} placeholder="Write a comment..." />
        <PostActions className="p-2.5" />
      </Card>

      <Card flush className="overflow-hidden">
        <div className="relative">
          <GalleryPhoto id={2} className="h-45" />
          <Badge tone="primary" className="absolute start-3 top-3 px-5 py-2.5">
            {eventCover.badge}
          </Badge>
          <CoverMenu items={POST_MENU.slice(0, 5)} label="Event options" />
        </div>
        <div className="p-5 font-ds-text">
          <PostHeader author={eventCover.author} menu={[]} className="mb-5" />
          <h4 className="m-0 mb-2.5 text-ds-body-strong text-ds-ink">{eventCover.title}</h4>
          <p className="m-0 mb-4 text-ds-ink-muted-48">{eventCover.text}</p>
          <dl className="m-0 mb-5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {WORKSHOP_TILES.map((tile) => (
              <div key={tile.label} className="h-full rounded-ds-sm border border-dashed border-ds-hairline bg-ds-surface-pearl/40 p-5">
                <dt className="text-ds-fine-print font-bold tracking-wide text-ds-ink-muted-48 uppercase">{tile.label}</dt>
                <dd className="m-0 mt-1.5 font-semibold text-ds-ink">{tile.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex justify-center gap-2.5">
            <Button variant="secondary" size="sm">
              <Icon name="tabler:bell" /> Remind Me
            </Button>
            <Button variant="primary" size="sm">
              <Icon name="tabler:user-plus" /> Register
            </Button>
          </div>
        </div>
      </Card>

      <PostCard author={timelapse.author} menu={POST_MENU}>
        <PostText>{timelapse.text}</PostText>
        <VideoGrid count={1} />
      </PostCard>

      <Card flush>
        <div className="p-5">
          <PostHeader author={communityPoll.author} menu={POST_MENU} />
          <Badge tone="primary" className="mb-2.5 px-5 py-2.5">
            {communityPoll.badge}
          </Badge>
          <h5 className="m-0 mb-1.5 font-ds-text font-bold text-ds-ink">{communityPoll.title}</h5>
          <p className="m-0 font-ds-text text-ds-ink-muted-48">{communityPoll.text}</p>
        </div>
        <div className="px-5 pb-5">
          <PollVote name="poll-right" tiles />
        </div>
      </Card>

      <Card flush>
        <div className="p-5 pb-3">
          <PostHeader author={sunset.author} menu={SHORT_POST_MENU}  />
        </div>
        <div className="px-5 pb-3">
          <GalleryPhoto id={8} className="h-65 rounded-ds-xs" />
        </div>
        <p className="m-0 px-5 py-2.5 font-ds-text text-ds-ink-muted-48">{sunset.text}</p>
        <PostActions className="p-2.5" />
      </Card>

      <Card flush className="overflow-hidden">
        <div className="relative">
          <GalleryPhoto id={12} className="h-50 brightness-50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-7.5 text-center font-ds-text text-white">
            <Icon name="tabler:quote" className="mb-2.5 text-3xl opacity-75" />
            <h4 className="m-0 mb-1.5 text-ds-body-strong">{inspiration.quote}</h4>
            <p className="m-0">{inspiration.text}</p>
          </div>
          <CoverMenu items={SHORT_POST_MENU} label="Inspiration options" />
        </div>
        <div className="flex items-center gap-3 p-5">
          <PostHeader author={inspiration.author} menu={[]} className="mb-0 flex-1" />
          <Icon name="tabler:heart-filled" className="text-lg text-ds-danger" />
        </div>
      </Card>
    </div>
  );
}

