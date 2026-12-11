import { AuthStatusIcon } from "../parts/AuthStatus";
import { AuthSubmitButton } from "../parts/AuthFields";
import { useAuthVariant } from "../parts/AuthVariantContext";
import { useAuthForm } from "../parts/useAuthForm";
import { NotYouLine } from "./AuthLines";
import { cn } from "@ds";

const noErrors = () => ({});

/** Formulário só com botão: ao enviar volta ao painel como no original. */
function useStatusSubmit() {
  return useAuthForm<Record<string, never>>({}, noErrors).handleSubmit;
}

/** Success mail: confirmação de e-mail verificado. */
export function SuccessMailView() {
  const variant = useAuthVariant();
  const handleSubmit = useStatusSubmit();

  return (
    <>
      <form onSubmit={handleSubmit}>
        <AuthStatusIcon icon="tabler:circle-check" tone="success" />
        <h4 className={cn("mb-9 text-center font-bold text-ds-ink", variant === "split" ? "text-base" : "text-lg")}>
          Well Done! Email verified Successfully
        </h4>
        <AuthSubmitButton>{variant === "card" ? "Back to Dashboard" : "Back to dashboard"}</AuthSubmitButton>
      </form>
      {variant === "split" ? <NotYouLine /> : null}
    </>
  );
}

/** Delete account: conta desativada com ação de reativar. */
export function DeleteAccountView() {
  const variant = useAuthVariant();
  const handleSubmit = useStatusSubmit();

  return (
    <form onSubmit={handleSubmit}>
      <AuthStatusIcon icon="tabler:trash-x" tone="danger" />
      <h4 className={cn("text-center text-lg font-bold text-ds-ink", variant === "split" ? "mb-5" : "mb-6")}>
        Account Deactivated
      </h4>
      <p className="mb-9 text-center text-ds-body text-ds-ink-muted-48">
        Your account is currently inactive. Reactivate now to regain access to all features and opportunities.
      </p>
      <AuthSubmitButton>Reactivate Now</AuthSubmitButton>
    </form>
  );
}
