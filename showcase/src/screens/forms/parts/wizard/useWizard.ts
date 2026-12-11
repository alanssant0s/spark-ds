import { useState } from "react";
import {
  WIZARD_EMAIL_PATTERN,
  WIZARD_FIELDS,
  WIZARD_MESSAGES,
  WIZARD_STEPS,
  type WizardField,
} from "@/data/forms/wizard";

export type WizardValues = Record<string, string>;
export type WizardErrors = Record<string, string>;

const LAST_STEP = WIZARD_STEPS.length - 1;

/** Erro de um campo obrigatório (arquivos não são validados, como no tema). */
function validateField(field: WizardField, value: string): string | undefined {
  if (field.kind === "file") return undefined;
  if (value.trim() === "") return WIZARD_MESSAGES.required;
  if (field.kind === "email" && !WIZARD_EMAIL_PATTERN.test(value)) return WIZARD_MESSAGES.email;
  return undefined;
}

/**
 * Estado de um wizard: etapa atual, valores dos campos e, quando
 * `validate` é verdadeiro, bloqueio de avanço enquanto a etapa tem erros.
 */
export function useWizard(validate: boolean) {
  const [current, setCurrent] = useState(0);
  const [reached, setReached] = useState(0);
  const [values, setValues] = useState<WizardValues>({});
  const [errors, setErrors] = useState<WizardErrors>({});

  const setValue = (id: string, value: string) => {
    setValues((previous) => ({ ...previous, [id]: value }));
    setErrors(({ [id]: _cleared, ...rest }) => rest);
  };

  const stepErrors = (index: number): WizardErrors => {
    const entries = WIZARD_FIELDS[WIZARD_STEPS[index].id].fields.flatMap((field) => {
      const message = validateField(field, values[field.id] ?? "");
      return message ? [[field.id, message] as const] : [];
    });
    return Object.fromEntries(entries);
  };

  const goTo = (index: number) => {
    const target = Math.min(Math.max(index, 0), LAST_STEP);
    if (validate && target > current) {
      const found = stepErrors(current);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        return;
      }
    }
    setErrors({});
    setCurrent(target);
    setReached((previous) => Math.max(previous, target));
  };

  return {
    current,
    values,
    errors,
    setValue,
    goTo,
    next: () => goTo(current + 1),
    back: () => goTo(current - 1),
    reachable: validate ? reached : LAST_STEP,
    isFirst: current === 0,
    isLast: current === LAST_STEP,
  };
}
