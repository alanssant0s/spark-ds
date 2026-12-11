import { GOOGLE_MAPS } from "@/data/plugins/googleMaps";
import { GoogleMapCard } from "./parts/maps/GoogleMapCard";

export default function MapsGoogleScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {GOOGLE_MAPS.map((spec) => (
        <GoogleMapCard key={spec.id} spec={spec} />
      ))}
    </div>
  );
}
