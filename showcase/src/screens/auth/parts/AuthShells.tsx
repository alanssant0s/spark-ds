import type { ReactNode } from "react";
import { Card, cn } from "@ds";
import type { AuthVariant } from "@/data/auth/authCopy";
import { AuthBackdrop } from "./AuthBackdrop";
import { AuthCopyright, AuthLogo } from "./AuthBits";
import { AuthSidePanel } from "./AuthSidePanel";

export type AuthShellProps = {
  children: ReactNode;
  /** Título + subtítulo; cada moldura decide se ele fica dentro do bloco da marca. */
  heading?: ReactNode;
  /** `wide` = logo com mais respiro (telas sem título/subtítulo, só na variante básica). */
  logoGap?: "default" | "wide";
  /** Split: a coluna do formulário cresce até 472px nas telas com conteúdo largo (padrão 424px). */
  wideColumn?: boolean;
};

/** Fundo claro com a arte de cápsulas nos cantos; base de todas as telas centradas. */
export function AuthCanvas({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ds-canvas-parchment">
      <AuthBackdrop />
      <div className="relative flex min-h-screen items-center p-12.5">
        <div className="mx-auto w-full max-w-324">{children}</div>
      </div>
    </div>
  );
}

/** Variante 1: cartão único centralizado, cópia fora do cartão. */
export function BasicAuthShell({ children, heading, logoGap = "default" }: AuthShellProps) {
  return (
    <AuthCanvas>
      <div className="flex justify-center px-2.5">
        <div className="w-full sm:w-2/3 md:w-1/2 2xl:w-2/5">
          <Card flush className="rounded-2xl!" bodyClassName="p-7.5">
            <div className={logoGap === "wide" ? "mb-5" : "mb-3"}>
              <AuthLogo />
              {heading}
            </div>
            {children}
          </Card>
          <AuthCopyright className="mt-7.5" />
        </div>
      </div>
    </AuthCanvas>
  );
}

/** Variante 2: cartão largo com formulário à esquerda e painel visual à direita. */
export function CardAuthShell({ children, heading }: AuthShellProps) {
  return (
    <AuthCanvas>
      <div className="flex justify-center">
        <div className="w-full xl:w-5/6">
          <Card flush className="overflow-hidden rounded-2xl!">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative p-12.5">
                <div className="mb-7.5">
                  <AuthLogo />
                  {heading}
                </div>
                {children}
                <AuthCopyright className="mt-7.5" />
              </div>
              <AuthSidePanel className="hidden lg:block" />
            </div>
          </Card>
        </div>
      </div>
    </AuthCanvas>
  );
}

/** Variante 3: coluna do formulário em altura total + painel visual ocupando o resto. */
export function SplitAuthShell({ children, heading, wideColumn = false }: AuthShellProps) {
  return (
    <div className="flex min-h-screen bg-ds-canvas">
      <div
        className={cn(
          "relative flex min-h-screen min-w-full flex-col justify-between overflow-hidden bg-ds-canvas p-12.5 md:min-w-0 md:shrink-0",
          wideColumn ? "md:w-118" : "md:w-106",
        )}
      >
        <AuthBackdrop placement="corner" cornerClassName="w-45" />
        <AuthLogo className="mb-7.5" />
        <div>
          {heading}
          {children}
        </div>
        <AuthCopyright className="mt-7.5" />
      </div>
      <AuthSidePanel className={cn("hidden w-full md:block")} />
    </div>
  );
}

const SHELLS: Record<AuthVariant, (props: AuthShellProps) => ReactNode> = {
  basic: BasicAuthShell,
  card: CardAuthShell,
  split: SplitAuthShell,
};

/** Escolhe a moldura pela variante (Strategy). */
export function AuthShell({ variant, ...props }: AuthShellProps & { variant: AuthVariant }) {
  const Shell = SHELLS[variant];
  return <Shell {...props} />;
}
