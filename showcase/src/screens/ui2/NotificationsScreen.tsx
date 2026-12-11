import { STACKED_TOASTS, TOAST_BRAND, TOAST_MESSAGE, TOAST_TIME } from "@/data/ui2/notifications";
import { CardGrid } from "./parts/CardGrid";
import { InlineToast } from "./parts/InlineToast";
import { ToneButton } from "./parts/ToneButton";
import { UiCard } from "./parts/UiCard";

const BRAND = { name: TOAST_BRAND, time: TOAST_TIME };

export default function NotificationsScreen() {
  return (
    <CardGrid columns={2}>
      <UiCard
        title="Basic"
        description="Toasts are as flexible as you need and have very little required markup. At a minimum, we require a single element to contain your “toasted” content and strongly encourage a dismiss button."
      >
        <InlineToast brand={BRAND} message={TOAST_MESSAGE} />
      </UiCard>

      <UiCard
        className="relative"
        title="Placement"
        description="Place toasts with custom CSS as you need them. The top right is often used for notifications, as is the top middle. If you’re only ever going to show one toast at a time, put the positioning styles right on the toast."
      >
        <div className="p-20">
          <div className="absolute start-1/2 top-45 -translate-x-1/2">
            <InlineToast brand={BRAND} message={TOAST_MESSAGE} widthClassName="w-60 md:w-80" />
          </div>
        </div>
      </UiCard>

      <UiCard title="Custom content">
        <div className="flex flex-col gap-3">
          <InlineToast variant="message" message={TOAST_MESSAGE} />
          <InlineToast variant="primary" message={TOAST_MESSAGE} />
          <InlineToast
            variant="actions"
            message={TOAST_MESSAGE}
            actions={(close) => (
              <>
                <ToneButton size="sm">Take action</ToneButton>
                <ToneButton tone="secondary" size="sm" aria-label="Close" onClick={close}>
                  Close
                </ToneButton>
              </>
            )}
          />
        </div>
      </UiCard>

      <UiCard
        title="Stacking"
        description="When you have multiple toasts, we default to vertiaclly stacking them in a readable manner."
      >
        <div className="flex justify-end">
          <div className="flex flex-col gap-5 p-5">
            {STACKED_TOASTS.map(({ id, time, message }) => (
              <InlineToast key={id} brand={{ name: TOAST_BRAND, time }} message={message} />
            ))}
          </div>
        </div>
      </UiCard>
    </CardGrid>
  );
}
