import { detectPlaceType, type PlaceType } from "@/lib/shots/detect";

export type Place = { name: string; area: string; type: PlaceType | null };

const BY_TAG: Record<string, PlaceType> = {
  "amenity=cafe": "cafe",
  "natural=beach": "beach",
  "amenity=marketplace": "market",
  "amenity=place_of_worship": "temple",
  "natural=water": "lake",
  "water=lake": "lake",
  "water=pond": "lake",
  "water=reservoir": "lake",
  "man_made=bridge": "landmark",
  "man_made=tower": "landmark",
  "tourism=attraction": "landmark",
  "tourism=museum": "landmark",
  "leisure=park": "nature",
  "leisure=garden": "nature",
  "natural=peak": "nature",
  "natural=wood": "nature",
  "landuse=forest": "nature",
  "waterway=waterfall": "nature",
  "tourism=hotel": "indoor",
  "amenity=restaurant": "indoor",
};

export function placeTypeFromOsm(key: string, value: string): PlaceType | null {
  if (key === "highway") return "street";
  if (key === "historic") return "landmark";
  return BY_TAG[`${key}=${value}`] ?? null;
}

type Properties = Partial<Record<"name" | "osm_key" | "osm_value" | "city" | "county" | "state" | "country", string>>;

export function parsePlaces(data: unknown): Place[] {
  const features = (data as { features?: { properties?: Properties }[] } | null)?.features ?? [];
  const places = new Map<string, Place>();
  for (const { properties: p = {} } of features) {
    if (!p.name) continue;
    const area = [p.city ?? p.county ?? p.state, p.country].filter(Boolean).join(", ");
    const type = placeTypeFromOsm(p.osm_key ?? "", p.osm_value ?? "") ?? detectPlaceType(p.name);
    const id = `${p.name}|${area}`;
    if (!places.has(id)) places.set(id, { name: p.name, area, type });
  }
  return [...places.values()];
}

export async function searchPlaces(query: string, signal: AbortSignal): Promise<Place[]> {
  // lat/lon chỉ để ưu tiên kết quả quanh Việt Nam.
  const params = new URLSearchParams({ q: query, limit: "5", lat: "16", lon: "107" });
  const response = await fetch(`https://photon.komoot.io/api/?${params}`, { signal });
  if (!response.ok) throw new Error(`Photon ${response.status}`);
  return parsePlaces(await response.json());
}
