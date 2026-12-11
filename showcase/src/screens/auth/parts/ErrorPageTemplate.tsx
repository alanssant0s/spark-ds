import type { ReactNode } from "react";
import { Card, cn } from "@ds";
import { MAINTENANCE_PAGE, type ErrorAction, type ErrorPageDefinition } from "@/data/auth/errorPages";
import { AuthCanvas } from "./AuthShells";
import { AuthCopyright, AuthLogo } from "./AuthBits";
import { MaintenanceIllustration } from "./MaintenanceIllustration";

const ACTION_BASE =
  "inline-flex h-9 cursor-pointer items-center justify-center rounded-ds-sm border px-4 font-ds-text text-ds-body font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ds-primary-focus focus-visible:outline-offset-2";

const SOLID_CLASS: Record<ErrorAction["tone"], string> = {
  primary: "border-ds-primary bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus",
  secondary: "border-ds-secondary bg-ds-secondary text-ds-on-primary hover:opacity-90",
  info: "border-ds-info bg-ds-info text-ds-on-primary hover:opacity-90",
};

const OUTLINE_CLASS: Record<ErrorAction["tone"], string> = {
  primary: "border-ds-primary text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "border-ds-secondary text-ds-secondary hover:bg-ds-secondary hover:text-ds-on-primary",
  info: "border-ds-info text-ds-info hover:bg-ds-info hover:text-ds-on-primary",
};

function actionClass({ tone, appearance }: ErrorAction): string {
  return cn(ACTION_BASE, appearance === "solid" ? SOLID_CLASS[tone] : OUTLINE_CLASS[tone]);
}

/** Botão ou âncora de ação da página de erro. */
export function ErrorActionButton({ action }: { action: ErrorAction }) {
  if (action.href) {
    return (
      <a href={action.href} className={actionClass(action)}>
        {action.label}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={actionClass(action)}
      onClick={action.goBack ? () => window.history.back() : undefined}
    >
      {action.label}
    </button>
  );
}

/** Texto com quebras de linha entre os itens. */
function MessageLines({ lines }: { lines: readonly string[] }) {
  return (
    <p className="mx-auto text-ds-body text-ds-ink-muted-48">
      {lines.map((line, index) => (
        <span key={line}>
          {index > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </p>
  );
}

function ErrorTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-xl font-bold text-ds-ink uppercase">{children}</h3>;
}

/** Moldura das páginas de erro: contêiner centralizado, cartão com logo e rodapé de copyright. */
function ErrorFrame({ widthClass, children }: { widthClass: string; children: ReactNode }) {
  return (
    <AuthCanvas>
      <div className="flex justify-center">
        <div className={widthClass}>{children}</div>
      </div>
    </AuthCanvas>
  );
}

const DEFAULT_WIDTH = "w-full sm:w-2/3 md:w-1/2 2xl:w-2/5";

/** Página de erro HTTP (400, 401, 403, 404, 408, 500): código em gradiente, título, texto e ações. */
export function ErrorPageTemplate({ page }: { page: ErrorPageDefinition }) {
  return (
    <ErrorFrame widthClass={DEFAULT_WIDTH}>
      <Card flush className="rounded-2xl!" bodyClassName="p-7.5">
        <AuthLogo className="mb-4" />
        <div className={cn("text-center", page.bodyPadding)}>
          <div className="my-4 bg-linear-to-r from-ds-primary to-ds-danger bg-clip-text text-7xl font-bold text-transparent">
            {page.code}
          </div>
          <ErrorTitle>{page.title}</ErrorTitle>
          <MessageLines lines={page.message} />
          <div className={cn("flex flex-wrap items-center justify-center gap-1.5", page.actionsMargin)}>
            {page.actions.map((action) => (
              <ErrorActionButton key={action.label} action={action} />
            ))}
          </div>
        </div>
      </Card>
      <AuthCopyright className="mt-7.5" />
    </ErrorFrame>
  );
}

/** Página "Site Under Maintenance": ilustração, texto e duas ações. */
export function MaintenancePageTemplate() {
  return (
    <ErrorFrame widthClass="w-full lg:w-1/2">
      <Card flush className="rounded-2xl!" bodyClassName="p-12.5">
        <AuthLogo />
        <div className="p-3 text-center">
          <MaintenanceIllustration className="mx-auto md:size-64" />
          <ErrorTitle>{MAINTENANCE_PAGE.title}</ErrorTitle>
          <MessageLines lines={MAINTENANCE_PAGE.message} />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {MAINTENANCE_PAGE.actions.map((action) => (
              <ErrorActionButton key={action.label} action={action} />
            ))}
          </div>
        </div>
        <AuthCopyright className="mt-18" />
      </Card>
    </ErrorFrame>
  );
}
