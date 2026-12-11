import { useCallback, useState, type ReactNode } from "react";
import { Button, Modal } from "@ds";
import {
  FULLSCREEN_BELOW_VARIANTS,
  MODAL_OVERFLOW_PARAGRAPHS,
  MODAL_PLACEHOLDER_BODY,
  SCROLLABLE_REPEATS,
} from "@/data/ui2/modals";
import { CardColumn } from "./parts/CardGrid";
import { StaticCards } from "./parts/collapsibleContext";
import { Code } from "./parts/Code";
import {
  ModalActions,
  ModalSampleBody,
  ModalShortBody,
} from "./parts/ModalContent";
import { ModalDialog } from "./parts/ModalDialog";
import { ToneButton } from "./parts/ToneButton";
import type { Tone } from "./parts/tones";
import { UiCard } from "./parts/UiCard";

type ModalId =
  | "standard"
  | "large"
  | "small"
  | "fullWidth"
  | "scrollable"
  | "top"
  | "bottom"
  | "center"
  | "multipleOne"
  | "multipleTwo"
  | "toggleOne"
  | "toggleTwo"
  | "fullscreen"
  | "fullscreenSm"
  | "fullscreenMd"
  | "fullscreenLg"
  | "fullscreenXl"
  | "fullscreenXxl"
  | "static";

const BELOW_MODAL_ID = {
  sm: "fullscreenSm",
  md: "fullscreenMd",
  lg: "fullscreenLg",
  xl: "fullscreenXl",
  xxl: "fullscreenXxl",
} as const satisfies Record<
  (typeof FULLSCREEN_BELOW_VARIANTS)[number]["breakpoint"],
  ModalId
>;

const scrollableParagraphs: string[] = Array.from(
  { length: SCROLLABLE_REPEATS },
  () => MODAL_OVERFLOW_PARAGRAPHS,
).flat();

function Buttons({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2.5">{children}</div>;
}

export default function ModalsScreen() {
  const [openId, setOpenId] = useState<ModalId | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  const isOpen = (id: ModalId) => openId === id;

  const trigger = (id: ModalId, label: string, tone: Tone = "primary") => (
    <ToneButton
      tone={tone}
      aria-haspopup="dialog"
      onClick={() => setOpenId(id)}
    >
      {label}
    </ToneButton>
  );

  return (
    <StaticCards>
      <CardColumn>
        <UiCard
          title="Modals"
          description="A rendered modal with header, body, and set of actions in the footer."
        >
          <Buttons>
            {trigger("standard", "Standard Modal")}
            {trigger("large", "Large Modal", "info")}
            {trigger("small", "Small Modal", "success")}
            {trigger("fullWidth", "Full width Modal")}
            {trigger("scrollable", "Scrollable Modal", "secondary")}
          </Buttons>
        </UiCard>

        <UiCard
          title="Modal Position"
          description="Specify the position for the modal. You can display modal at top, bottom, or center of page."
        >
          <Buttons>
            {trigger("top", "Top Modal", "secondary")}
            {trigger("bottom", "Bottom Modal", "secondary")}
            {trigger("center", "Center modal", "secondary")}
          </Buttons>
        </UiCard>

        <UiCard
          title="Multiple Modal"
          description="Display a series of modals one by one to guide your users on multiple aspects or take step wise input."
        >
          <Buttons>{trigger("multipleOne", "Multiple Modal")}</Buttons>
        </UiCard>

        <UiCard
          title="Toggle Between Modals"
          description={
            <>
              Toggle between multiple modals with some clever placement of the{" "}
              <Code>data-hs-overlay</Code> attributes.
            </>
          }
        >
          <Buttons>
            {trigger("toggleOne", "Open first modal", "secondary")}
          </Buttons>
        </UiCard>

        <UiCard
          title="Fullscreen Modal"
          description="Another override is the option to pop up a modal that covers the user viewport."
        >
          <Buttons>
            {trigger("fullscreen", "Fullscreen Modal")}
            {FULLSCREEN_BELOW_VARIANTS.map(({ breakpoint, button }) => (
              <span key={breakpoint}>
                {trigger(BELOW_MODAL_ID[breakpoint], button)}
              </span>
            ))}
          </Buttons>
        </UiCard>

        <UiCard
          title="Static Backdrop"
          description="When backdrop is set to static, the modal will not close when clicking outside it. Click the button below to try it."
        >
          <Buttons>{trigger("static", "Static Backdrop", "info")}</Buttons>
        </UiCard>

        <Modal
          open={isOpen("standard")}
          onClose={close}
          title="Modal Heading"
          footer={<ModalActions onClose={close} />}
        >
          <ModalSampleBody />
        </Modal>

        <Modal
          open={isOpen("large")}
          onClose={close}
          size="lg"
          title="Large modal"
          footer={<ModalActions onClose={close} />}
        >
          {MODAL_PLACEHOLDER_BODY}
        </Modal>

        <ModalDialog
          open={isOpen("small")}
          onClose={close}
          width="sm"
          title="Small modal"
          footer={<ModalActions onClose={close} />}
        >
          {MODAL_PLACEHOLDER_BODY}
        </ModalDialog>

        <ModalDialog
          open={isOpen("fullWidth")}
          onClose={close}
          width="full"
          title="Modal Heading"
          footer={<ModalActions onClose={close} />}
        >
          <ModalSampleBody />
        </ModalDialog>

        <Modal
          open={isOpen("scrollable")}
          onClose={close}
          className="max-h-[85vh]"
          title="Modal Heading"
          footer={
            <>
              <ToneButton tone="secondary" onClick={close}>
                Close
              </ToneButton>
              <Button variant="primary" size="md" onClick={close}>
                Save changes
              </Button>
            </>
          }
        >
          {scrollableParagraphs.map((text, index) => (
            // eslint-disable-next-line react/no-array-index-key -- texto repetido de propósito
            <p
              key={index}
              className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-80"
            >
              {text}
            </p>
          ))}
        </Modal>

        <ModalDialog
          open={isOpen("top")}
          onClose={close}
          position="top"
          title="Modal Heading"
          footer={<ModalActions onClose={close} />}
        >
          <ModalShortBody />
        </ModalDialog>

        <ModalDialog
          open={isOpen("bottom")}
          onClose={close}
          position="bottom"
          title="Modal Heading"
          footer={<ModalActions onClose={close} />}
        >
          <ModalShortBody />
        </ModalDialog>

        <Modal
          open={isOpen("center")}
          onClose={close}
          title="Modal Heading"
          footer={<ModalActions onClose={close} />}
        >
          <ModalShortBody />
        </Modal>

        <Modal
          open={isOpen("multipleOne")}
          onClose={close}
          title="Modal Heading"
          footer={
            <Button
              variant="primary"
              size="md"
              aria-haspopup="dialog"
              onClick={() => setOpenId("multipleTwo")}
            >
              Next
            </Button>
          }
        >
          <ModalShortBody />
        </Modal>

        <Modal
          open={isOpen("multipleTwo")}
          onClose={close}
          title="Modal Heading"
          footer={
            <Button variant="primary" size="md" onClick={close}>
              Close
            </Button>
          }
        >
          <ModalShortBody />
        </Modal>

        <Modal
          open={isOpen("toggleOne")}
          onClose={close}
          title="Modal 1"
          footer={
            <Button
              variant="primary"
              size="md"
              aria-haspopup="dialog"
              onClick={() => setOpenId("toggleTwo")}
            >
              Open second modal
            </Button>
          }
        >
          <p className="font-ds-text text-ds-body text-ds-ink-muted-80">
            Show a second modal and hide this one with the button below.
          </p>
        </Modal>

        <Modal
          open={isOpen("toggleTwo")}
          onClose={close}
          title="Modal 2"
          footer={
            <Button
              variant="primary"
              size="md"
              onClick={() => setOpenId("toggleOne")}
            >
              Back to first
            </Button>
          }
        >
          <p className="font-ds-text text-ds-body text-ds-ink-muted-80">
            Hide this modal and show the first with the button below.
          </p>
        </Modal>

        <ModalDialog
          open={isOpen("fullscreen")}
          onClose={close}
          fullscreen
          title="Full Screen Modal"
          footer={<ModalActions onClose={close} />}
        >
          {MODAL_PLACEHOLDER_BODY}
        </ModalDialog>

        {FULLSCREEN_BELOW_VARIANTS.map(({ breakpoint, title }) => (
          <ModalDialog
            key={breakpoint}
            open={isOpen(BELOW_MODAL_ID[breakpoint])}
            onClose={close}
            fullscreenBelow={breakpoint}
            title={title}
            footer={<ModalActions onClose={close} />}
          >
            {MODAL_PLACEHOLDER_BODY}
          </ModalDialog>
        ))}

        <ModalDialog
          open={isOpen("static")}
          onClose={close}
          staticBackdrop
          title="Modal title"
          footer={
            <>
              <ToneButton tone="secondary" onClick={close}>
                Close
              </ToneButton>
              <Button variant="primary" size="md" onClick={close}>
                Save changes
              </Button>
            </>
          }
        >
          I will not close if you click outside me. Don't even try to press
          escape key.
        </ModalDialog>
      </CardColumn>
    </StaticCards>
  );
}
