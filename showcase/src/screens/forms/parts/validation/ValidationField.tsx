import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { FieldFeedback } from "../FieldFeedback";
import { FieldLabel } from "../layout";
import type { FieldTone } from "../InputField";
import type { FieldState } from "../useFormValidation";

/** Converte o estado de validação no `tone` visual do campo. */
export function toneOf(state: FieldState): FieldTone {
  if (state === "valid") return "success";
  if (state === "invalid") return "danger";
  return "default";
}

/** Rótulo + controle + mensagem de feedback ("Looks great!" ou o erro). */
export function ValidationField({
  label,
  htmlFor,
  state,
  validMessage,
  errorMessage,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  state: FieldState;
  validMessage?: string;
  errorMessage: string | null;
  className?: string;
  children: (tone: FieldTone) => ReactNode;
}) {
  return (
    <div className={cn(className)}>
      <FieldLabel htmlFor={htmlFor} className="mb-2">
        {label}
      </FieldLabel>
      {children(toneOf(state))}
      {state === "valid" && validMessage ? <FieldFeedback tone="success">{validMessage}</FieldFeedback> : null}
      {state === "invalid" && errorMessage ? <FieldFeedback tone="danger">{errorMessage}</FieldFeedback> : null}
    </div>
  );
}
