import { useId, useState } from "react";
import { Modal } from "@ds";
import { Icon } from "@/components/Icon";
import { MODAL_TRIGGER_LABEL, SIGN_IN_COPY, SIGN_UP_COPY } from "@/data/forms/layout";
import { ChoiceControl } from "../ChoiceControl";
import { InputField } from "../InputField";
import { FormCard } from "../layout";
import { ToneButton } from "../ToneButton";
import { LabeledField } from "./LabeledField";

/** Painel de login (título, campos, "manter conectado" e botão). */
function SignInPanel({ showHeading = true }: { showHeading?: boolean }) {
  const emailId = useId();
  const passwordId = useId();
  return (
    <div className="md:p-7.5">
      {showHeading ? (
        <>
          <h4 className="mb-1.25 font-ds-text text-lg font-bold uppercase text-ds-ink">{SIGN_IN_COPY.title}</h4>
          <p className="mb-7.5 font-ds-text text-ds-body text-ds-ink-muted-48">{SIGN_IN_COPY.description}</p>
        </>
      ) : null}
      <form onSubmit={(event) => event.preventDefault()}>
        <LabeledField id={emailId} label="Email address" required className="mb-5">
          <InputField id={emailId} type="email" placeholder="you@example.com" required />
        </LabeledField>
        <LabeledField id={passwordId} label="Password" required className="mb-5">
          <InputField id={passwordId} type="password" placeholder="••••••••" required />
        </LabeledField>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <ChoiceControl
            label={SIGN_IN_COPY.remember}
            labelClassName="italic font-medium! text-ds-ink-muted-48!"
          />
          <ToneButton type="submit" pill>
            <strong>{SIGN_IN_COPY.submit}</strong>
          </ToneButton>
        </div>
      </form>
    </div>
  );
}

/** Convite para criar conta, ao lado do login. */
function SignUpPrompt() {
  return (
    <div className="text-center">
      <span className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-ds-secondary/15 text-ds-secondary">
        <Icon name="tabler:user-hexagon" className="size-7" />
      </span>
      <h4 className="mb-2 font-ds-text text-lg text-ds-ink">{SIGN_UP_COPY.title}</h4>
      <p className="mb-5 font-ds-text text-ds-body text-ds-ink-muted-48">{SIGN_UP_COPY.description}</p>
      <a href="#form-layout" className="font-ds-text text-ds-body font-semibold text-ds-primary underline">
        {SIGN_UP_COPY.link}
      </a>
    </div>
  );
}

function SignInLayout({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <div className="grid grid-cols-1 items-center gap-7.5 md:grid-cols-2">
      <div className="border-b border-dashed border-ds-hairline pb-4 md:border-b-0 md:border-e md:pb-0">
        <SignInPanel showHeading={showHeading} />
      </div>
      <SignUpPrompt />
    </div>
  );
}

export function BasicFormCard() {
  return (
    <FormCard title="Basic Form">
      <SignInLayout />
    </FormCard>
  );
}

export function ModalFormCard() {
  const [open, setOpen] = useState(false);
  return (
    <FormCard title="Modal Form">
      <div className="text-center">
        <ToneButton onClick={() => setOpen(true)}>{MODAL_TRIGGER_LABEL}</ToneButton>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={SIGN_IN_COPY.title} size="lg">
        <SignInLayout showHeading={false} />
      </Modal>
    </FormCard>
  );
}
