import type { ReactNode } from "react";

export type CoverBannerProps = {
  quote: string;
  /** Linha pequena abaixo da citação ("– MyStatus"). */
  caption?: string;
  /** Botão ou ícone exibido abaixo da citação. */
  action?: ReactNode;
};

/** Faixa de capa do perfil: foto do tema com degradê escuro por cima e a citação centralizada. */
export function CoverBanner({ quote, caption, action }: CoverBannerProps) {
  return (
    <div
      className="relative h-75 overflow-hidden rounded-ds-md bg-cover bg-center"
      style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/profile-bg.jpg)` }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-t from-ds-surface-tile-3 via-ds-surface-tile-3/80 to-ds-surface-tile-3/50 p-7.5 text-center">
        <h3 className="mb-1.25 text-2xl text-white italic">{`"${quote}"`}</h3>
        {caption ? <p className="mb-5 text-white">{caption}</p> : null}
        {action}
      </div>
    </div>
  );
}
