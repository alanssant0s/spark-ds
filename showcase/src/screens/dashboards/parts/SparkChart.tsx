import type { ApexOptions } from "apexcharts";
import { useCallback } from "react";
import { ApexChart, type ApexChartProps } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { sparkChartColors, type SparkChartColors } from "./chartColors";

/** Função pura que monta as opções Apex a partir das cores do Spark. Defina no módulo para manter a identidade estável. */
export type SparkChartBuilder = (colors: SparkChartColors) => ApexOptions;

export type SparkChartProps = Omit<ApexChartProps, "buildOptions"> & {
  build: SparkChartBuilder;
};

/** O Apex do Spark reserva 7px a mais sob o donut (min-height = height + 7). */
const DONUT_EXTRA_HEIGHT = 7;

/**
 * Altura do contêiner igual à do Spark: o SVG tem `height`, mas a versão do Apex daqui
 * deixa 15px vazios sob gráficos com eixos e o Spark reserva 7px sob o donut.
 */
function frameHeight(type: SparkChartProps["type"], height: SparkChartProps["height"]): number | undefined {
  if (typeof height !== "number") return undefined;
  return type === "donut" ? height + DONUT_EXTRA_HEIGHT : height;
}

/** `ApexChart` que entrega ao `build` as cores nomeadas do Spark (primary, alpha, gamma, gray...). */
export function SparkChart({ build, className, ...props }: SparkChartProps) {
  const buildOptions = useCallback((palette: ChartPalette) => build(sparkChartColors(palette)), [build]);
  const frame = frameHeight(props.type, props.height);
  return (
    <div className={className} style={frame === undefined ? undefined : { height: frame, overflow: "hidden" }}>
      <ApexChart {...props} buildOptions={buildOptions} />
    </div>
  );
}
