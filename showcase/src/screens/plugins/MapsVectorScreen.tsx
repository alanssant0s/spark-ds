import { VECTOR_MAPS } from "@/data/plugins/vectorMaps";
import { VectorMapCard } from "./parts/maps/VectorMapCard";

export default function MapsVectorScreen() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {VECTOR_MAPS.map((spec) => (
        <VectorMapCard key={spec.id} spec={spec} />
      ))}
    </div>
  );
}
