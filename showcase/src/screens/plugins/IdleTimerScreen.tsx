import { useEffect, useState } from "react";
import { Card, Toast } from "@ds";
import { Icon } from "@/components/Icon";
import { InlineCode } from "./parts/CodeBlock";
import { useIdleTimer } from "./parts/useIdleTimer";

const IDLE_LIMIT_SECONDS = 5;
const TOAST_DURATION_MS = 3000;

export default function IdleTimerScreen() {
  const { idle, idleCount, returnCount } = useIdleTimer({ idleLimitSeconds: IDLE_LIMIT_SECONDS });
  const [idleToastOpen, setIdleToastOpen] = useState(false);
  const [backToastOpen, setBackToastOpen] = useState(false);

  useEffect(() => {
    if (idleCount > 0) setIdleToastOpen(true);
  }, [idleCount]);

  useEffect(() => {
    if (returnCount > 0) setBackToastOpen(true);
  }, [returnCount]);

  return (
    <Card title="Idle Timer Plugin">
      {idle ? (
        <div role="alert" className="mb-4 rounded-ds-sm bg-ds-danger-soft px-4 py-3 text-ds-danger">
          Your session has expired. Please move your mouse to resume your activity.
        </div>
      ) : null}
      <p className="text-ds-ink-muted-48">
        The Idle Timer plugin allows you to monitor user activity on the page. Idle is defined as a lack of mouse
        movement, scrolling, or keyboard input.
      </p>
      <div className="p-6 text-center">
        <Icon name="tabler:fingerprint" className="mx-auto mb-5 block text-4xl text-ds-ink" />
        <h3 className="mb-2 font-ds-text text-2xl italic text-ds-ink">
          Please stay idle for {IDLE_LIMIT_SECONDS} seconds
        </h3>
      </div>
      <p className="text-ds-ink">
        You can instantiate the timer either statically or on a specific element. Element-bound timers will only track
        activity within that element, whereas global timers will monitor activity on the entire page. To set up
        page-level activity, you can initialize the timer on <InlineCode>document</InlineCode>,{" "}
        <InlineCode>document.documentElement</InlineCode>, or <InlineCode>document.body</InlineCode>. The
        initialization returns a jQuery object, allowing for method chaining.
      </p>
      <Toast
        open={backToastOpen}
        tone="success"
        title="Welcome Back"
        message="We missed you! Welcome back!"
        placement="top-right"
        durationMs={TOAST_DURATION_MS}
        onClose={() => setBackToastOpen(false)}
      />
      <Toast
        open={idleToastOpen}
        tone="warning"
        title="Idle Alert"
        message="You've been inactive for too long. Please interact with the page to continue."
        placement="top-right"
        durationMs={TOAST_DURATION_MS}
        className="top-24"
        onClose={() => setIdleToastOpen(false)}
      />
    </Card>
  );
}
