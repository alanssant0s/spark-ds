import { cn } from "@ds/lib/cn";
import { WIZARD_FIELDS, WIZARD_STEPS, type WizardCardSpec } from "@/data/forms/wizard";
import { FormCard } from "../layout";
import { ToneButton } from "../ToneButton";
import { useWizard } from "./useWizard";
import { WizardFieldControl } from "./WizardFieldControl";
import { WizardStepper } from "./WizardStepper";

const MAX_PERCENT = 100;

function StepFields({ wizard }: { wizard: ReturnType<typeof useWizard> }) {
  const { fields, columns } = WIZARD_FIELDS[WIZARD_STEPS[wizard.current].id];
  return (
    <div className={cn("grid grid-cols-1 gap-5 pb-5", columns === 2 && "md:grid-cols-2")}>
      {fields.map((field) => (
        <WizardFieldControl
          key={field.id}
          field={field}
          value={wizard.values[field.id] ?? ""}
          error={wizard.errors[field.id]}
          onChange={(value) => wizard.setValue(field.id, value)}
        />
      ))}
    </div>
  );
}

function WizardNav({ wizard, progress }: { wizard: ReturnType<typeof useWizard>; progress: boolean }) {
  const previous = WIZARD_STEPS[wizard.current - 1];
  const following = WIZARD_STEPS[wizard.current + 1];
  const backLabel = progress && previous ? `← Back: ${previous.title}` : "← Back";
  const nextLabel = wizard.isLast ? "Finish" : progress && following ? `Next: ${following.title} →` : "Next →";

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
      <ToneButton
        tone="secondary"
        className="w-full md:w-auto"
        disabled={wizard.isFirst}
        onClick={wizard.back}
      >
        {backLabel}
      </ToneButton>
      <ToneButton
        tone="primary"
        className="w-full md:w-auto"
        onClick={wizard.isLast ? undefined : wizard.next}
        type={wizard.isLast ? "submit" : "button"}
      >
        {nextLabel}
      </ToneButton>
    </div>
  );
}

/** Um dos quatro cartões do wizard (básico, com validação, com barra de progresso ou vertical). */
export function WizardCard({ spec }: { spec: WizardCardSpec }) {
  const wizard = useWizard(spec.id === "validation");
  const vertical = spec.id === "vertical";
  const progress = spec.id === "progress";
  const percent = ((wizard.current + 1) / WIZARD_STEPS.length) * MAX_PERCENT;

  const stepper = (
    <WizardStepper
      steps={WIZARD_STEPS}
      current={wizard.current}
      reachable={wizard.reachable}
      orientation={vertical ? "vertical" : "horizontal"}
      onSelect={wizard.goTo}
    />
  );
  const body = (
    <form noValidate onSubmit={(event) => event.preventDefault()}>
      <StepFields wizard={wizard} />
      <WizardNav wizard={wizard} progress={progress} />
    </form>
  );

  return (
    <FormCard title={spec.title}>
      {progress ? (
        <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-ds-canvas-parchment">
          <div
            role="progressbar"
            aria-label="Wizard progress"
            aria-valuemin={0}
            aria-valuemax={MAX_PERCENT}
            aria-valuenow={percent}
            className="h-full bg-ds-primary transition-[width] duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      ) : null}
      {vertical ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>{stepper}</div>
          <div className="rounded-ds-xs border border-dashed border-ds-hairline p-7.5 md:col-span-2">{body}</div>
        </div>
      ) : (
        <>
          {stepper}
          <div className="pt-6">{body}</div>
        </>
      )}
    </FormCard>
  );
}
