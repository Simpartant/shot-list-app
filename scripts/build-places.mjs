import { mkdir, readFile, writeFile } from "node:fs/promises";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { pathToFileURL } from "node:url";
import { worshipType } from "../src/lib/places/worship.mjs";

const ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];
const OUTPUT = new URL("../src/lib/places/places.json", import.meta.url);
const PROVINCES = 34;
const ATTEMPTS = 12;
const PAUSE_MS = 8000;
const CACHE = process.env.PLACES_CACHE;

const GENERIC = new Set([
  "chợ", "công viên", "vườn hoa", "hồ", "hồ nước", "ao", "chùa", "đền", "đình", "miếu",
  "nhà thờ", "đài tưởng niệm", "bãi biển", "bãi tắm", "thác", "market", "industry pond",
]);

const FILTERS = [
  '["amenity"="place_of_worship"]',
  '["amenity"="marketplace"]',
  '["natural"="beach"]',
  '["natural"="water"]',
  '["landuse"="reservoir"]',
  '["leisure"="park"]',
  '["waterway"="waterfall"]',
  '["natural"="peak"]["wikidata"]',
  '["historic"]',
  '["tourism"~"^(attraction|museum)$"]',
  '["man_made"~"^(bridge|tower)$"]["wikidata"]',
];

function typeOf(tags, name) {
  if (tags.amenity === "place_of_worship") return worshipType(tags.religion, name);
  if (tags.amenity === "marketplace") return "market";
  if (tags.natural === "beach") return "beach";
  if (tags.landuse === "reservoir" || ["lake", "reservoir"].includes(tags.water)) return "lake";
  if (tags.natural === "water" && !tags.water) return "lake";
  if (tags.leisure === "park" || tags.waterway === "waterfall" || (tags.natural === "peak" && tags.wikidata)) return "nature";
  if (tags.historic || ["attraction", "museum"].includes(tags.tourism)) return "landmark";
  if (["bridge", "tower"].includes(tags.man_made) && tags.wikidata) return "landmark";
  return null;
}

export function toEntry({ tags = {} }) {
  const name = (tags["name:vi"] ?? tags.name ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
  if (!name || GENERIC.has(name.toLowerCase())) return null;
  if ((tags.highway || tags.railway || tags.route) && !tags.tourism) return null;
  const type = typeOf(tags, name);
  return type && { name, type, famous: Boolean(tags.wikidata) };
}

const sameNameKey = (name) =>
  name
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .map((word) => {
      const letters = word.normalize("NFD");
      const tones = letters.match(/[\u0300\u0301\u0303\u0309\u0323]/g) ?? [];
      return letters.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "") + tones.join("");
    })
    .join(" ");

export function buildData(provinces) {
  const areas = provinces.map(({ area }) => area);
  const found = new Map();
  provinces.forEach(({ elements }, area) => {
    for (const element of elements) {
      const entry = toEntry(element);
      if (!entry) continue;
      const key = `${sameNameKey(entry.name)}|${area}`;
      const known = found.get(key);
      if (!known || (entry.famous && !known.famous)) found.set(key, { ...entry, area });
    }
  });
  const ranked = [...found.values()].sort(
    (a, b) => b.famous - a.famous || a.name.length - b.name.length || a.name.localeCompare(b.name, "vi") || a.area - b.area,
  );
  return { areas, famous: ranked.filter((entry) => entry.famous).length, places: ranked.map(({ name, area, type }) => [name, area, type]) };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function overpass(query) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(ENDPOINTS[(attempt - 1) % ENDPOINTS.length], {
        method: "POST",
        headers: { "User-Agent": "place-list-builder" },
        body: new URLSearchParams({ data: `[out:json][timeout:180];${query}` }),
      });
      if (!response.ok) throw new Error(`Overpass ${response.status}`);
      const { elements, remark } = await response.json();
      if (remark) throw new Error(remark);
      return elements;
    } catch (error) {
      if (attempt === ATTEMPTS) throw error;
      console.log(`retry ${attempt}: ${error.message}`);
      await sleep(Math.min(attempt * 15000, 90000));
    }
  }
}

async function cached(key, load) {
  if (!CACHE) return load();
  const file = `${CACHE}/${key}.json`;
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    const value = await load();
    await mkdir(CACHE, { recursive: true });
    await writeFile(file, JSON.stringify(value));
    return value;
  }
}

async function main() {
  setDefaultAutoSelectFamilyAttemptTimeout(5000);
  const relations = await cached("provinces", () => overpass('rel["boundary"="administrative"]["admin_level"="4"]["ISO3166-2"~"^VN-"];out tags;'));
  if (relations.length !== PROVINCES) throw new Error(`expected ${PROVINCES} provinces, got ${relations.length}`);
  relations.sort((a, b) => a.tags.name.localeCompare(b.tags.name, "vi"));
  const provinces = [];
  for (const { id, tags } of relations) {
    const parts = FILTERS.map((filter) => `nwr${filter}["name"](area.a);`).join("");
    const elements = await cached(id, async () => {
      await sleep(PAUSE_MS);
      return overpass(`area(${3600000000 + id})->.a;(${parts});out tags;`);
    });
    provinces.push({ area: tags.name, elements });
    console.log(`${provinces.length}/${PROVINCES} ${tags.name}: ${elements.length}`);
  }
  const data = buildData(provinces);
  await writeFile(OUTPUT, `${JSON.stringify(data)}\n`);
  console.log(`${data.places.length} places`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
