import type { ApexOptions } from "apexcharts";
import { useCallback } from "react";
import { ApexChart, type ApexChartProps } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { pacesChartColors, type PacesChartColors } from "./chartColors";

/** Função pura que monta as opções Apex a partir das cores do Paces. Defina no módulo para manter a identidade estável. */
export type PacesChartBuilder = (colors: PacesChartColors) => ApexOptions;

export type PacesChartProps = Omit<ApexChartProps, "buildOptions"> & {
  build: PacesChartBuilder;
};

/** O Apex do Paces reserva 7px a mais sob o donut (min-height = height + 7). */
const DONUT_EXTRA_HEIGHT = 7;

/**
 * Altura do contêiner igual à do Paces: o SVG tem `height`, mas a versão do Apex daqui
 * deixa 15px vazios sob gráficos com eixos e o Paces reserva 7px sob o donut.
 */
function frameHeight(type: PacesChartProps["type"], height: PacesChartProps["height"]): number | undefined {
  if (typeof height !== "number") return undefined;
  return type === "donut" ? height + DONUT_EXTRA_HEIGHT : height;
}

/** `ApexChart` que entrega ao `build` as cores nomeadas do Paces (primary, alpha, gamma, gray...). */
export function PacesChart({ build, className, ...props }: PacesChartProps) {
  const buildOptions = useCallback((palette: ChartPalette) => build(pacesChartColors(palette)), [build]);
  const frame = frameHeight(props.type, props.height);
  return (
    <div className={className} style={frame === undefined ? undefined : { height: frame, overflow: "hidden" }}>
      <ApexChart {...props} buildOptions={buildOptions} />
    </div>
  );
}
