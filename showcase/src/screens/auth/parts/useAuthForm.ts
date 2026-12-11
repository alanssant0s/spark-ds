import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";

export type AuthFormValues = Record<string, string | boolean>;
export type AuthFormErrors<V extends AuthFormValues> = Partial<Record<keyof V, string>>;
export type AuthValidator<V extends AuthFormValues> = (values: V) => AuthFormErrors<V>;

/** Destino após um envio válido (no Spark todos os formulários apontam para o painel). */
export const POST_SUBMIT_HASH = "#index";

type UseAuthFormResult<V extends AuthFormValues> = {
  values: V;
  errors: AuthFormErrors<V>;
  setValue: <K extends keyof V>(name: K, value: V[K]) => void;
  /** Handler de `onChange` para `<input>` de texto e checkbox. */
  bind: (name: keyof V) => (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

/**
 * Estado + validação do formulário de auth.
 * Valida só ao enviar e limpa o erro do campo assim que ele é editado.
 */
export function useAuthForm<V extends AuthFormValues>(
  initial: V,
  validate: AuthValidator<V>,
  onValid: () => void = () => {
    window.location.hash = POST_SUBMIT_HASH;
  },
): UseAuthFormResult<V> {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<AuthFormErrors<V>>({});

  const setValue = useCallback(<K extends keyof V>(name: K, value: V[K]) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  }, []);

  const bind = useCallback(
    (name: keyof V) => (event: ChangeEvent<HTMLInputElement>) => {
      const { type, checked, value } = event.target;
      setValue(name, (type === "checkbox" ? checked : value) as V[keyof V]);
    },
    [setValue],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const found = validate(values);
      const hasErrors = Object.values(found).some(Boolean);
      setErrors(found);
      if (!hasErrors) onValid();
    },
    [validate, values, onValid],
  );

  return { values, errors, setValue, bind, handleSubmit };
}
