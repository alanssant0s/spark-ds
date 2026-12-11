import { BrandLockup } from "@ds";
import { Icon } from "@/components/Icon";
import { COUNTDOWN_UNITS } from "@/data/pages/comingSoon";
import { CornerDecoration } from "./parts/CornerDecoration";
import { useCountdown } from "./parts/useCountdown";

const PAD_LENGTH = 2;

export default function ComingSoonScreen() {
  const countdown = useCountdown();

  return (
    <div className="flex min-h-screen w-full bg-ds-canvas">
      <div className="relative flex min-h-screen w-full flex-col justify-between bg-ds-canvas p-12.5 md:min-w-160 md:max-w-160">
        <CornerDecoration className="w-45" />

        <div className="flex justify-center">
          <BrandLockup />
        </div>

        <div>
          <h3 className="my-2.5 text-center font-ds-text text-xl font-bold text-ds-ink">Something Exciting is Coming</h3>
          <p className="text-center font-ds-text text-ds-body text-ds-ink-muted-48">
            We’re working hard to bring you something amazing. Stay tuned!
          </p>

          <div className="my-7.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="timer" aria-label="Time until launch">
            {COUNTDOWN_UNITS.map(({ unit, label }) => (
              <div key={unit} className="rounded-ds-sm bg-ds-canvas-parchment px-3 py-6 text-center text-ds-primary">
                <h2 className="mb-2 font-ds-text text-4xl font-bold tabular-nums">
                  {String(countdown[unit]).padStart(PAD_LENGTH, "0")}
                </h2>
                <p className="font-ds-text text-ds-fine-print font-semibold text-ds-ink">{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-[linear-gradient(90deg,var(--color-ds-secondary)_0%,var(--color-ds-danger)_100%)] bg-clip-text text-center font-ds-text text-lg font-bold text-transparent">
            Stay tunned!
          </div>

          <form
            className="relative mx-auto mt-5 flex items-center overflow-hidden rounded-ds-md lg:w-sm"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="coming-soon-email" className="sr-only">
              Email
            </label>
            <input
              id="coming-soon-email"
              type="email"
              placeholder="Enter email..."
              className="w-full rounded-ds-md border border-ds-hairline bg-ds-canvas py-3 ps-10 pe-28 font-ds-text text-ds-body font-semibold text-ds-ink placeholder:text-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
            />
            <Icon name="tabler:mail" className="absolute start-3 text-lg text-ds-ink-muted-48" />
            <button
              type="submit"
              className="absolute end-0 cursor-pointer rounded-ds-md rounded-s-none border-0 bg-ds-secondary px-6 py-3.25 font-ds-text text-ds-body font-medium text-ds-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
            >
              Notify me!
            </button>
          </form>
        </div>

        <p className="mt-7.5 text-center font-ds-text text-ds-body text-ds-ink-muted-48">
          &copy; 2026 Spark DS
        </p>
      </div>

      <div
        aria-hidden
        className="hidden flex-1 bg-gradient-to-t from-ds-surface-black via-ds-surface-black/80 to-ds-surface-tile-3 md:block"
      />
    </div>
  );
}
