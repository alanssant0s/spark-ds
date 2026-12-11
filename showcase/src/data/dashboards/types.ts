/** Tons semânticos do Spark usados em ícones, barras e textos dos dashboards. */
export type Tone = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark";

export type DeltaDirection = "up" | "down";

/** Variação percentual com direção (seta verde/vermelha). */
export type Delta = { direction: DeltaDirection; value: string };

/** Entrada da linha do tempo "Recent Activity". */
export type ActivityItem = {
  id: string;
  title: string;
  description: string;
  author: string;
  icon: string;
  tone: Tone;
};

/** Indicador de faixa (rótulo, valor, ícone redondo e variação "Since last month"). */
export type StripKpi = {
  id: string;
  label: string;
  value: string;
  icon: string;
  tone: Tone;
  delta: Delta;
};

/** Marcas com glifo disponível (redes sociais e navegadores). */
export type BrandName =
  | "google"
  | "instagram"
  | "linkedin"
  | "dribbble"
  | "messenger"
  | "meta"
  | "telegram"
  | "x"
  | "whatsapp"
  | "snapchat"
  | "chrome"
  | "firefox"
  | "safari"
  | "opera"
  | "edge"
  | "brave"
  | "tor"
  | "other";

export type GoalCardData = { id: string; kicker: string; title: string; amount: string; icon: string; tone: Tone };
