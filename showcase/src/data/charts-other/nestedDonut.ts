import type { ChartRoles } from "./chartRoles";

/** Fatia de um anel: cor vem de um papel do tema, nunca de hex. */
export type NestedRingSlice = { name: string; value: number; role: keyof ChartRoles };

/** Anel de um gráfico aninhado (do mais externo ao mais interno). */
export type NestedRing = {
  name: string;
  slices: NestedRingSlice[];
  /** Opacidade das cores do anel (1 = cheia). */
  opacity?: number;
  /** Anel sólido (pizza) em vez de rosca. */
  solid?: boolean;
};

export type NestedDonutDefinition = {
  height: number;
  /** Mostra a legenda com os nomes dos anéis acima/abaixo. */
  legendPosition: "top" | "bottom";
  rings: NestedRing[];
};

/** "Nested Pie Chart" do ECharts: pizza interna (3 canais) + anel externo (8 origens). */
export const NESTED_PIE: NestedDonutDefinition = {
  height: 560,
  legendPosition: "top",
  rings: [
    {
      name: "Access From",
      slices: [
        { name: "Baidu", value: 1048, role: "primary" },
        { name: "Direct", value: 335, role: "secondary" },
        { name: "Email", value: 310, role: "delta" },
        { name: "Google", value: 251, role: "beta" },
        { name: "Union Ads", value: 234, role: "alpha" },
        { name: "Bing", value: 147, role: "zeta" },
        { name: "Video Ads", value: 135, role: "dark" },
        { name: "Others", value: 102, role: "text" },
      ],
    },
    {
      name: "Channel",
      solid: true,
      slices: [
        { name: "Search Engine", value: 1548, role: "gamma" },
        { name: "Direct", value: 775, role: "alpha" },
        { name: "Marketing", value: 679, role: "delta" },
      ],
    },
  ],
};

/** "Multi Series Pie" do Chart.js: anéis 2024 (externo) e 2023 (interno, 30%). */
export const MULTI_SERIES_DOUGHNUT: NestedDonutDefinition = {
  height: 300,
  legendPosition: "bottom",
  rings: [
    {
      name: "2024",
      slices: [
        { name: "Organic Search", value: 300, role: "primary" },
        { name: "Social Media", value: 150, role: "secondary" },
        { name: "Referral", value: 100, role: "beta" },
        { name: "Email Campaign", value: 80, role: "gray" },
      ],
    },
    {
      name: "2023",
      opacity: 0.3,
      slices: [
        { name: "Organic Search", value: 250, role: "primary" },
        { name: "Social Media", value: 120, role: "secondary" },
        { name: "Referral", value: 90, role: "dark" },
        { name: "Email Campaign", value: 60, role: "gray" },
      ],
    },
  ],
};
