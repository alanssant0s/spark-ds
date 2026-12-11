/** Intervalo entre pontos novos do gráfico em tempo real. */
export const REALTIME_TICK_MS = 2_000;

/** Passo do eixo X (um dia). */
export const REALTIME_STEP_MS = 86_400_000;

/** Quantos pontos o gráfico mantém visíveis. */
export const REALTIME_WINDOW_POINTS = 12;

/** Valores que entram no gráfico, em ordem circular (sem `Math.random`). */
export const REALTIME_VALUES: readonly number[] = [
  58, 74, 36, 82, 49, 67, 23, 90, 41, 55, 78, 31, 64, 87, 19, 72, 46, 60, 85, 28, 53, 69, 38, 80,
];
