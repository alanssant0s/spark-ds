import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { JOB_DETAILS, POST_MENU, POSTS, SHORT_POST_MENU, TRAIL_COMMENTS, WORKSHOP_DETAILS } from "@/data/dashboards/social";
import { CommentThread } from "./CommentThread";
import { GalleryPhoto } from "./GalleryPhoto";
import { PostActions } from "./PostActions";
import { PostCard } from "./PostCard";
import { PostHeader } from "./PostHeader";
import { MetaList, PhotoGrid, PollVote, PostText, PostTitle, QuoteBlock, VideoGrid } from "./postBodies";
import { CongratsCard, QuickComposerCard } from "./cards";

const PAD = "px-5";

/** Coluna da esquerda do feed (11 cartões, na ordem do original). */
export function LeftColumn() {
  const { seasons, trails, workshop, timelapse, poll, job, link, weather, song } = POSTS;
  return (
    <div className="flex flex-col gap-5">
      <QuickComposerCard />
      <CongratsCard />

      <PostCard author={seasons.author} menu={POST_MENU}>
        <PostText>{seasons.text}</PostText>
        <PhotoGrid layout="split" />
      </PostCard>

      <Card flush>
        <div className="p-5 pb-0">
          <PostHeader author={trails.author} menu={POST_MENU} />
          <QuoteBlock variant="centered" text={trails.text} />
        </div>
        <CommentThread comments={TRAIL_COMMENTS} placeholder="Add a comment..." />
        <PostActions className="p-2.5" initiallyOn={false} offLabel="Like(45)" />
      </Card>

      <PostCard author={workshop.author} menu={POST_MENU} actions={null}>
        <PostTitle>{workshop.title}</PostTitle>
        <PostText muted>{workshop.text}</PostText>
        <MetaList lines={WORKSHOP_DETAILS} />
        <div className="flex gap-2.5">
          <Button variant="secondary" size="sm">
            <Icon name="tabler:bell" /> Interested
          </Button>
          <Button variant="primary" size="sm">
            <Icon name="tabler:user-plus" /> Join Now
          </Button>
        </div>
      </PostCard>

      <PostCard author={timelapse.author} menu={POST_MENU}>
        <PostText>{timelapse.text}</PostText>
        <VideoGrid count={2} />
      </PostCard>

      <PostCard author={poll.author} menu={POST_MENU} actions={null}>
        <PostTitle>{poll.title}</PostTitle>
        <PostText muted>{poll.text}</PostText>
        <PollVote name="poll-left" />
      </PostCard>

      <Card flush>
        <div className="p-5 pb-3">
          <PostHeader author={job.author} menu={POST_MENU}  />
        </div>
        <div className={`${PAD} pb-3`}>
          <div className="rounded-ds-sm border border-ds-hairline bg-ds-surface-pearl/40 p-5">
            <h5 className="m-0 mb-1.5 font-ds-text font-bold text-ds-ink">{job.title}</h5>
            <PostText muted>{job.text}</PostText>
            <MetaList lines={JOB_DETAILS} />
            <Button variant="primary" size="sm" className="w-full rounded-full!">
              Apply Now
            </Button>
          </div>
        </div>
        <PostActions className={`${PAD} pb-3`} replyLabel={null} toggleKind="save" initiallyOn={false} />
      </Card>

      <Card flush>
        <div className="p-5 pb-3">
          <PostHeader author={link.author} menu={POST_MENU}  />
        </div>
        <div className={`${PAD} pb-3`}>
          <PostText muted>{link.text}</PostText>
          <div className="flex overflow-hidden rounded-ds-lg border border-ds-hairline">
            <GalleryPhoto id={7} className="w-35 shrink-0" />
            <div className="p-5 font-ds-text">
              <h6 className="m-0 mb-1.5 text-ds-caption font-bold text-ds-ink">{link.cardTitle}</h6>
              <p className="m-0 text-ds-caption text-ds-ink-muted-48">{link.cardText}</p>
            </div>
          </div>
        </div>
        <PostActions className="p-5" />
      </Card>

      <Card flush>
        <div className="p-5 pb-3">
          <PostHeader author={weather.author} menu={SHORT_POST_MENU.slice(1)}  />
        </div>
        <div className={PAD}>
          <div className="rounded-ds-sm bg-ds-primary/10 p-7.5 text-center text-ds-primary">
            <h1 className="m-0 text-4xl">🌤️</h1>
            <h3 className="m-0 mb-2.5 font-ds-text text-ds-display-md font-bold">{weather.temperature}</h3>
            <p className="m-0 font-ds-text">
              Clear skies in <strong>{weather.place}</strong>
            </p>
          </div>
          <p className="m-0 mt-5 mb-4 text-center font-ds-text text-ds-ink-muted-48">{weather.text}</p>
        </div>
        <PostActions className="justify-center p-5 pt-0" replyLabel="Comment" initiallyOn={false} />
      </Card>

      <Card flush>
        <div className="p-5 pb-0">
          <PostHeader author={song.author} menu={SHORT_POST_MENU}  />
          <h5 className="m-0 mt-5 mb-1.5 font-ds-text font-bold text-ds-ink">{song.title}</h5>
          <PostText muted>{song.text}</PostText>
          <div className="flex items-center gap-3 rounded-ds-lg bg-ds-surface-pearl p-5 font-ds-text">
            <GalleryPhoto id={5} className="size-15 shrink-0 rounded-ds-xs" />
            <div>
              <div className="font-semibold text-ds-ink">{song.track}</div>
              <small className="text-ds-ink-muted-48">{song.artist}</small>
              <div className="mt-2.5 flex items-center gap-2 text-ds-ink-muted-48">
                <Icon name="tabler:player-play-filled" />
                <span className="h-1 w-40 rounded-full bg-ds-hairline" />
                <span className="text-ds-fine-print">0:00</span>
              </div>
            </div>
          </div>
        </div>
        <PostActions className="px-5 py-3.5" />
      </Card>
    </div>
  );
}
