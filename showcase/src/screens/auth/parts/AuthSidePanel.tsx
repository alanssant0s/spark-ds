import { cn } from "@ds";
import { AuthBackdropArt } from "./AuthBackdrop";

type AuthSidePanelProps = {
  className?: string;
};

/**
 * Painel lateral das variantes card/split. No Paces é uma foto com gradiente escuro por cima;
 * aqui o fundo é um degradê de tokens (primária → secundária) com o mesmo véu escuro e a arte de cápsulas.
 */
export function AuthSidePanel({ className }: AuthSidePanelProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden bg-linear-to-br from-ds-primary via-ds-secondary to-ds-info",
        className,
      )}
    >
      <div className="absolute -right-24 -top-16 opacity-40">
        <AuthBackdropArt className="w-[44rem]" />
      </div>
      <div className="absolute -bottom-40 -left-32 rotate-180 opacity-40">
        <AuthBackdropArt className="w-[44rem]" />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-ds-ink via-ds-ink/80 to-ds-ink/50" />
    </div>
  );
}
