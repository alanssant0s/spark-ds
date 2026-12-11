import { useCallback, useMemo, useState, type FormEvent } from "react";
import type { FieldRule, FieldValue } from "@/data/forms/validationTypes";

export type { FieldRule, FieldValue };

export type FieldState = "idle" | "valid" | "invalid";

export type ValidationApi<K extends string> = {
  values: Record<K, FieldValue>;
  setValue: (name: K, value: FieldValue) => void;
  /** Mensagem de erro de cada campo (ou `null`). */
  errors: Record<K, string | null>;
  /** Antes do primeiro envio todos ficam `idle`; depois `valid`/`invalid`. */
  stateOf: (name: K) => FieldState;
  submitted: boolean;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  isValid: boolean;
};

function validate(rule: FieldRule, value: FieldValue): string | null {
  if (typeof value === "boolean") return value ? null : rule.requiredMessage;
  const trimmed = value.trim();
  if (trimmed === "") return rule.requiredMessage;
  if (rule.pattern && !rule.pattern.regex.test(trimmed)) return rule.pattern.message;
  return null;
}

/**
 * Validação do lado do cliente no estilo "was-validated" do Bootstrap/Spark:
 * nada é marcado até o primeiro envio; depois cada campo revalida a cada mudança.
 */
export function useFormValidation<K extends string>(
  rules: Record<K, FieldRule>,
  initial: Record<K, FieldValue>,
  onValid?: (values: Record<K, FieldValue>) => void,
): ValidationApi<K> {
  const [values, setValues] = useState<Record<K, FieldValue>>(initial);
  const [submitted, setSubmitted] = useState(false);

  const setValue = useCallback((name: K, value: FieldValue) => {
    setValues((current) => ({ ...current, [name]: value }));
  }, []);

  const errors = useMemo(() => {
    const result = {} as Record<K, string | null>;
    (Object.keys(rules) as K[]).forEach((name) => {
      result[name] = validate(rules[name], values[name]);
    });
    return result;
  }, [rules, values]);

  const isValid = (Object.values(errors) as (string | null)[]).every((message) => message === null);

  const stateOf = useCallback(
    (name: K): FieldState => {
      if (!submitted) return "idle";
      return errors[name] ? "invalid" : "valid";
    },
    [errors, submitted],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitted(true);
      if (isValid) onValid?.(values);
    },
    [isValid, onValid, values],
  );

  return { values, setValue, errors, stateOf, submitted, handleSubmit, isValid };
}
