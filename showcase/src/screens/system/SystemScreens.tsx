import {
  AppShell,
  Button,
  EmptyState,
  LumenMark,
  Skeleton,
  Text,
} from "@innova/design-system";
import type { Navigate } from "../../navigation/types";

type Props = { onNavigate: Navigate };

function SystemCard({
  code,
  title,
  description,
  actionLabel,
  onAction,
}: {
  code: string;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex min-h-[calc(100vh-88px)] items-center justify-center bg-ds-canvas-parchment px-6 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="mb-6 flex justify-center">
          <LumenMark width={40} height={40} aria-hidden />
        </div>
        <Text variant="fine-print" tone="muted-48" className="mb-4 block tracking-[0.16em] uppercase">
          {code}
        </Text>
        <Text variant="display-lg">{title}</Text>
        <Text variant="body" tone="muted-80" className="mx-auto mt-3 max-w-md">
          {description}
        </Text>
        <Button className="mt-8" size="md" variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}

export function NotFoundPage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="404"
      title="Página não encontrada"
      description="O endereço não existe neste showcase mock."
      actionLabel="Ir para o dashboard"
      onAction={() => onNavigate("dashboard")}
    />
  );
}

export function ForbiddenPage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="403"
      title="Sem permissão"
      description="Sua conta mock não tem acesso a este recurso."
      actionLabel="Voltar ao início"
      onAction={() => onNavigate("dashboard")}
    />
  );
}

export function ServerErrorPage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="500"
      title="Algo deu errado"
      description="Erro interno simulado. Tente novamente."
      actionLabel="Tentar de novo"
      onAction={() => onNavigate("dashboard")}
    />
  );
}

export function MaintenancePage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="503"
      title="Em manutenção"
      description="O Lumen está em manutenção programada (mock)."
      actionLabel="Ver landing"
      onAction={() => onNavigate("landing")}
    />
  );
}

export function OfflinePage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="Offline"
      title="Você está offline"
      description="Sem conexão. As ações continuam apenas mockadas localmente."
      actionLabel="Recarregar"
      onAction={() => onNavigate("dashboard")}
    />
  );
}

export function SessionExpiredPage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="Sessão"
      title="Sessão expirada"
      description="Faça login novamente para continuar."
      actionLabel="Ir para login"
      onAction={() => onNavigate("login")}
    />
  );
}

export function ComingSoonPage({ onNavigate }: Props) {
  return (
    <SystemCard
      code="Soon"
      title="Em breve"
      description="Este módulo ainda não foi liberado no showcase."
      actionLabel="Voltar"
      onAction={() => onNavigate("dashboard")}
    />
  );
}

export function EmptyCollectionPage({ onNavigate }: Props) {
  return (
    <div className="p-6">
      <EmptyState
        title="Nada por aqui"
        description="Empty state padrão para coleções sem itens."
        action={
          <Button variant="primary" onClick={() => onNavigate("record-form")}>
            Criar primeiro item
          </Button>
        }
      />
    </div>
  );
}

export function LoadingPage() {
  return (
    <AppShell
      navItems={[
        { id: "home", label: "Home", active: true, onSelect: () => undefined },
        { id: "records", label: "Registros", onSelect: () => undefined },
      ]}
    >
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96 max-w-full" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <Skeleton key={item} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    </AppShell>
  );
}
