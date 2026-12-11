import type { ReactNode } from "react";

/** Faixa de botões pequenos sobre/sob o gráfico (intervalos, "Update", "Randomize"...). */
export function ToolbarButtons({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return <div className={`flex flex-wrap gap-1 ${centered ? "mt-2 justify-center" : "mb-3"}`}>{children}</div>;
}
