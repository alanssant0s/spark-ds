import { useMemo } from "react";
import { useDocumentPalette } from "@/components/charts/useDocumentPalette";
import { chartRoles } from "@/data/charts-other/chartRoles";
import { PIE_CATEGORIES, US_STATES } from "@/data/charts-other/echartGeoMap";
import { pieCategoryColors, UsPieOverlay } from "./UsPieOverlay";
import { UsTileMap } from "./UsTileMap";

/** "Pie Chart on Geo Map": mapa em roxo com quatro mini pizzas e legenda das categorias. */
export function UsPieMap() {
  const palette = useDocumentPalette();
  const colors = useMemo(() => pieCategoryColors(chartRoles(palette)), [palette]);
  return (
    <div>
      <ul className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1 font-ds-text text-ds-caption text-ds-ink-muted-48">
        {PIE_CATEGORIES.map((category, index) => (
          <li key={category} className="flex items-center gap-1.5">
            <span aria-hidden className="inline-block size-2 rounded-full" style={{ backgroundColor: colors[index] }} />
            {category}
          </li>
        ))}
      </ul>
      <UsTileMap
        states={US_STATES}
        fillClassName="fill-ds-secondary"
        tooltipContent={(state) => state.name}
        overlay={(tooltip) => <UsPieOverlay colors={colors} tooltip={tooltip} />}
      />
    </div>
  );
}
