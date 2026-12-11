import { US_STATES } from "@/data/charts-other/echartGeoMap";
import { UsTileMap } from "./UsTileMap";

/** "USA Map": estados em azul claro, realce amarelo e tooltip com o nome. */
export function UsaMap() {
  return <UsTileMap states={US_STATES} fillClassName="fill-ds-info" tooltipContent={(state) => state.name} />;
}
