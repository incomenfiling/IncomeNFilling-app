import { PlacePage, placeMetadata } from "@/components/landing/PlacePage";
import { PLACES } from "@/data/places";

const place = PLACES.bhagalpur;
export const metadata = placeMetadata(place);

export default function Page() {
  return <PlacePage place={place} />;
}
