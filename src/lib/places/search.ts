import { detectPlaceType, type PlaceType } from "@/lib/shots/detect";
import { worshipType } from "./worship.mjs";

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
  "amenity=restaurant": "restaurant",
  "amenity=fast_food": "restaurant",
  "amenity=food_court": "restaurant",
  "tourism=hotel": "hotel",
  "tourism=guest_house": "hotel",
  "tourism=hostel": "hotel",
  "tourism=motel": "hotel",
  "tourism=resort": "hotel",
  "leisure=resort": "hotel",
};

export function placeTypeFromOsm(key: string, value: string): PlaceType | null {
  if (key === "highway") return "street";
  if (key === "historic") return "landmark";
  return BY_TAG[`${key}=${value}`] ?? null;
}

function typeOf(key: string, value: string, name: string, religion?: string) {
  if (key === "amenity" && value === "place_of_worship") return worshipType(religion, name);
  return placeTypeFromOsm(key, value) ?? detectPlaceType(name);
}

const ENDPOINT = "https://nominatim.openstreetmap.org/search";
const MIN_GAP_MS = 1000;

type Item = {
  name?: string;
  category?: string;
  type?: string;
  extratags?: { religion?: string } | null;
  address?: Partial<Record<"city" | "town" | "state" | "county" | "country", string>>;
};

export function parsePlaces(data: unknown): Place[] {
  const places = new Map<string, Place>();
  for (const { name, category = "", type = "", address = {}, extratags } of Array.isArray(data) ? (data as Item[]) : []) {
    if (!name) continue;
    const area = [address.city ?? address.town ?? address.state ?? address.county, address.country].filter(Boolean).join(", ");
    const id = `${name}|${area}`;
    if (!places.has(id)) places.set(id, { name, area, type: typeOf(category, type, name, extratags?.religion) });
  }
  return [...places.values()];
}

const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

export function createPlaceSearch() {
  const known = new Map<string, Place[]>();
  let lastCallAt = -Infinity;

  return async function searchPlaces(query: string, signal: AbortSignal): Promise<Place[]> {
    const cached = known.get(query);
    if (cached) return cached;
    const wait = lastCallAt + MIN_GAP_MS - Date.now();
    if (wait > 0) await pause(wait, signal);
    lastCallAt = Date.now();
    const params = new URLSearchParams({
      q: query, format: "jsonv2", limit: "5", addressdetails: "1", extratags: "1", "accept-language": "vi", viewbox: "102,24,110,8",
    });
    const response = await fetch(`${ENDPOINT}?${params}`, { signal });
    if (!response.ok) throw new Error(`Nominatim ${response.status}`);
    const places = parsePlaces(await response.json());
    known.set(query, places);
    return places;
  };
}
