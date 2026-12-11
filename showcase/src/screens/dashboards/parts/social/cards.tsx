import { Button, Card, TextArea } from "@ds";
import { Icon } from "@/components/Icon";
import { ACHIEVEMENT, COMPOSER_ACTIONS, CONGRATS } from "@/data/dashboards/social";

const STAT_BOX = "rounded-ds-sm border border-dashed border-ds-hairline px-5 py-2.5 text-center";

/** Botões redondos de atalho do compositor (tag, local, foto, humor). */
function ComposerShortcuts({ withLabels }: { withLabels: boolean }) {
  return (
    <div className="flex gap-1.25">
      {COMPOSER_ACTIONS.map((action) => (
        <button
          key={action.id}
          type="button"
          aria-label={action.label}
          className={`inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-ds-xs border-0 bg-ds-surface-pearl text-sm text-ds-ink ${withLabels ? "px-3" : "w-8"}`}
        >
          <Icon name={action.icon} className="text-base" />
          {withLabels ? <span className="hidden md:block">{action.label}</span> : null}
        </button>
      ))}
    </div>
  );
}

/** "What's on your mind?" (atalhos + botão Post). */
export function QuickComposerCard() {
  return (
    <Card>
      <h5 className="m-0 mb-2.5 font-ds-secondary leading-normal font-medium text-ds-ink">What&apos;s on your mind?</h5>
      <TextArea aria-label="Share your thoughts" placeholder="Share your thoughts..." rows={3} />
      <div className="flex items-center justify-between pt-2.5">
        <ComposerShortcuts withLabels={false} />
        <Button variant="dark-utility" size="sm">
          Post
        </Button>
      </div>
    </Card>
  );
}

/** "Create a Post" (área de texto, atalhos e Publish). */
export function CreatePostCard() {
  return (
    <Card>
      <h5 className="m-0 font-ds-text font-semibold text-ds-ink">Create a Post</h5>
      <span className="mb-4 block font-ds-text text-ds-fine-print text-ds-ink-muted-48">Share updates with your network</span>
      <TextArea aria-label="Post content" placeholder="What's on your mind?" rows={4} />
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
        <ComposerShortcuts withLabels />
        <Button variant="primary" size="sm">
          Publish
        </Button>
      </div>
    </Card>
  );
}

/** Cartão de parabéns pelos 5.000 inscritos. */
export function CongratsCard() {
  return (
    <Card bodyClassName="text-center">
      <h1 className="m-0 mb-2.5 text-[28px] leading-normal">🏆</h1>
      <h4 className="m-0 mb-1.25 font-ds-secondary text-lg leading-normal font-semibold text-ds-ink">{CONGRATS.title}</h4>
      <p className="m-0 mb-5 text-ds-ink-muted-48 italic">
        Congratulations! You’ve reached <strong>{CONGRATS.highlight}</strong>! Your community is growing fast!
      </p>
      <dl className="m-0 mb-5 flex justify-center gap-7.5">
        {CONGRATS.stats.map((stat) => (
          <div key={stat.id} className="text-center font-ds-text">
            <dt className="font-ds-secondary text-ds-fine-print leading-normal font-medium text-ds-ink">{stat.label}</dt>
            <dd className="m-0 font-bold text-ds-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap justify-center gap-2.5">
        <Button variant="secondary" size="sm" className="border border-ds-success bg-transparent text-ds-success hover:bg-ds-success hover:text-white">
          <Icon name="tabler:share" /> Share Achievement
        </Button>
        <Button variant="primary" size="sm">
          <Icon name="tabler:user" /> View Profile
        </Button>
      </div>
    </Card>
  );
}

/** Cartão "Achievement Unlocked" com faixa de destaque e métricas. */
export function AchievementCard() {
  return (
    <Card flush>
      <div className="relative rounded-t-ds-sm bg-ds-primary/10 px-2.5 py-5 text-ds-primary md:px-7.5">
        <h4 className="m-0 font-ds-text text-ds-body-strong font-bold">{ACHIEVEMENT.title}</h4>
        <span className="absolute end-0 top-5 rounded-s-ds-sm bg-ds-warning px-2.5 py-1.5 font-ds-text text-ds-caption font-semibold text-white">
          {ACHIEVEMENT.ribbon}
        </span>
      </div>
      <div className="px-5 py-7.5 text-center">
        <h1 className="m-0 mb-5 text-4xl">💡</h1>
        <h4 className="m-0 mb-1.5 font-ds-text text-ds-body-strong font-semibold text-ds-ink">{ACHIEVEMENT.heading}</h4>
        <p className="m-0 mb-7 font-ds-text text-ds-ink-muted-48">
          You’ve just reached <strong className="text-ds-ink">{ACHIEVEMENT.highlight}</strong> for your outstanding activity. Keep up the great momentum!
        </p>
        <dl className="m-0 mb-7 flex flex-wrap justify-center gap-2.5">
          {ACHIEVEMENT.stats.map((stat) => (
            <div key={stat.id} className={STAT_BOX}>
              <dt className="font-ds-text text-ds-fine-print text-ds-ink-muted-48">{stat.label}</dt>
              <dd className="m-0 font-ds-text text-ds-caption font-bold text-ds-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex justify-center gap-2.5">
          <Button variant="secondary" size="sm">
            <Icon name="tabler:share" /> Share
          </Button>
          <Button variant="primary" size="sm" className="bg-ds-success!">
            <Icon name="tabler:user" /> Profile
          </Button>
        </div>
      </div>
    </Card>
  );
}

