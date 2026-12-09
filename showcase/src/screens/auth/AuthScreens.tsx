import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Alert,
  AuthLayout,
  Button,
  Checkbox,
  IconButton,
  Link,
  Text,
  TextField,
  Toast,
} from "@innova/lumen-ds";
import type { Navigate } from "../../navigation/types";

type AuthProps = { onNavigate: Navigate };

function EyeGlyph({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A9.8 9.8 0 0112 5c5 0 9.3 3.1 11 7-1.1 2.6-3.1 4.7-5.7 6M6.1 6.1C4.2 7.4 2.7 9.2 2 12c1.7 3.9 6 7 11 7a10 10 0 004.1-.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function LoginPage({ onNavigate }: AuthProps) {
  const [email, setEmail] = useState("ana@innova.com");
  const [password, setPassword] = useState("pulse123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Preencha e-mail e senha.");
      return;
    }
    if (password.length < 4) {
      setError("Credenciais inválidas (mock).");
      return;
    }
    setError("");
    onNavigate("two-factor");
  };

  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")}
      title="Entrar"
      subtitle="Acesse o Lumen com sua conta."
      footer={
        <Text variant="caption" tone="muted-80">
          Não tem conta?{" "}
          <button type="button" className="text-ds-primary" onClick={() => onNavigate("signup")}>
            Criar conta
          </button>
        </Text>
      }
    >
      <form className="space-y-4" onSubmit={submit}>
        {error ? <Alert tone="error">{error}</Alert> : null}
        <TextField label="E-mail" type="email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} required />
        <TextField
          label="Senha"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          required
          trailing={
            <IconButton
              type="button"
              size="sm"
              label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              className="rounded-full hover:bg-black/5"
              onClick={() => setShowPassword((value) => !value)}
              onMouseDown={(event) => event.preventDefault()}
            >
              <EyeGlyph open={showPassword} />
            </IconButton>
          }
        />
        <div className="flex justify-between">
          <button type="button" className="font-ds-text text-ds-caption text-ds-primary" onClick={() => onNavigate("forgot")}>
            Esqueci a senha
          </button>
          <button type="button" className="font-ds-text text-ds-caption text-ds-ink-muted-80" onClick={() => onNavigate("lock")}>
            Lock screen
          </button>
        </div>
        <Button type="submit" variant="primary" className="w-full">
          Continuar
        </Button>
      </form>
    </AuthLayout>
  );
}

export function SignupPage({ onNavigate }: AuthProps) {
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");

  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")}
      title="Criar conta"
      subtitle="Comece no Lumen em poucos passos."
      footer={
        <Text variant="caption" tone="muted-80">
          Já tem conta?{" "}
          <button type="button" className="text-ds-primary" onClick={() => onNavigate("login")}>
            Entrar
          </button>
        </Text>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!accepted) {
            setError("Aceite os termos para continuar.");
            return;
          }
          onNavigate("verify");
        }}
      >
        {error ? <Alert tone="error">{error}</Alert> : null}
        <TextField label="Nome" required defaultValue="Ana Silva" />
        <TextField label="E-mail" type="email" required defaultValue="ana@innova.com" />
        <TextField label="Senha" type="password" required defaultValue="pulse123" />
        <TextField label="Confirmar senha" type="password" required defaultValue="pulse123" />
        <Checkbox
          checked={accepted}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setAccepted(e.target.checked)}
          label={
            <>
              Aceito os <Link href="#">Termos de uso</Link>
            </>
          }
        />
        <Button type="submit" variant="primary" className="w-full">
          Criar conta
        </Button>
      </form>
    </AuthLayout>
  );
}

export function ForgotPasswordPage({ onNavigate }: AuthProps) {
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Recuperar senha" subtitle="Enviaremos um link mock para o seu e-mail.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          onNavigate("check-email");
        }}
      >
        <TextField label="E-mail" type="email" required defaultValue="ana@innova.com" />
        <Button type="submit" variant="primary" className="w-full">
          Enviar link
        </Button>
        <Button type="button" variant="pearl" className="w-full" onClick={() => onNavigate("login")}>
          Voltar ao login
        </Button>
      </form>
    </AuthLayout>
  );
}

export function CheckEmailPage({ onNavigate }: AuthProps) {
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Verifique seu e-mail" subtitle="Enviamos (mock) um link para ana@innova.com.">
      <Alert tone="success">Link de recuperação gerado no showcase.</Alert>
      <Button variant="primary" className="w-full" onClick={() => onNavigate("reset")}>
        Abrir link de reset
      </Button>
      <Button variant="pearl" className="w-full" onClick={() => onNavigate("login")}>
        Voltar
      </Button>
    </AuthLayout>
  );
}

export function ResetPasswordPage({ onNavigate }: AuthProps) {
  const [toast, setToast] = useState(false);
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Nova senha" subtitle="Defina uma senha forte para sua conta.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setToast(true);
          window.setTimeout(() => onNavigate("login"), 900);
        }}
      >
        <TextField label="Nova senha" type="password" required defaultValue="pulse1234" />
        <TextField label="Confirmar senha" type="password" required defaultValue="pulse1234" />
        <Button type="submit" variant="primary" className="w-full">
          Salvar senha
        </Button>
      </form>
      <Toast open={toast} message="Senha atualizada (mock)." tone="success" onClose={() => setToast(false)} />
    </AuthLayout>
  );
}

export function LockScreenPage({ onNavigate }: AuthProps) {
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Sessão pausada" subtitle="Ana Silva · ana@innova.com">
      <TextField label="Senha" type="password" required defaultValue="pulse123" />
      <Button variant="primary" className="w-full" onClick={() => onNavigate("dashboard")}>
        Desbloquear
      </Button>
      <Button variant="pearl" className="w-full" onClick={() => onNavigate("login")}>
        Trocar de conta
      </Button>
    </AuthLayout>
  );
}

export function VerifyEmailPage({ onNavigate }: AuthProps) {
  const [toast, setToast] = useState(false);
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Confirme seu e-mail" subtitle="Enviamos um código mock para ana@innova.com.">
      <Alert tone="info">Use qualquer código de 6 dígitos para seguir.</Alert>
      <TextField label="Código" defaultValue="123456" />
      <Button variant="primary" className="w-full" onClick={() => onNavigate("dashboard")}>
        Verificar
      </Button>
      <Button
        variant="pearl"
        className="w-full"
        onClick={() => setToast(true)}
      >
        Reenviar e-mail
      </Button>
      <Toast open={toast} message="E-mail reenviado (mock)." tone="success" onClose={() => setToast(false)} />
    </AuthLayout>
  );
}

export function InviteAcceptPage({ onNavigate }: AuthProps) {
  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Convite para o Lumen" subtitle="Você foi convidada para o workspace Lumen como Editor.">
      <Alert tone="info">Convite de João Lima · expira em 7 dias (mock).</Alert>
      <Button variant="primary" className="w-full" onClick={() => onNavigate("signup")}>
        Aceitar e criar conta
      </Button>
      <Button variant="pearl" className="w-full" onClick={() => onNavigate("login")}>
        Já tenho conta
      </Button>
    </AuthLayout>
  );
}

export function TwoFactorPage({ onNavigate }: AuthProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  return (
    <AuthLayout
      onLogoClick={() => onNavigate("landing")} title="Verificação em duas etapas" subtitle="Digite o código mock de 6 dígitos.">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.replace(/\D/g, "").length < 6) {
            setError("Informe 6 dígitos.");
            return;
          }
          onNavigate("dashboard");
        }}
      >
        {error ? <Alert tone="error">{error}</Alert> : null}
        <TextField
          label="Código"
          value={code}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setCode(e.target.value)}
          placeholder="000000"
          required
        />
        <Button type="submit" variant="primary" className="w-full">
          Confirmar
        </Button>
        <Button type="button" variant="pearl" className="w-full" onClick={() => onNavigate("login")}>
          Voltar
        </Button>
      </form>
    </AuthLayout>
  );
}
