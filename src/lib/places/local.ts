import type { PlaceType } from "@/lib/shots/detect";
import type { Place } from "./search";

export type PlaceData = { areas: string[]; famous: number; places: [string, number, PlaceType][] };
export type PlaceIndex = { search(query: string): Place[] };

const MIN_LENGTH = 3;
const LIMIT = 5;
const TONES = /[\u0300\u0301\u0303\u0309\u0323]/g;

type Word = { plain: string; shaped: string; tones: string };

function toWord(text: string): Word {
  const letters = text.normalize("NFD");
  const shaped = letters.replace(TONES, "");
  return { shaped, tones: (letters.match(TONES) ?? []).join(""), plain: shaped.replace(/\p{M}/gu, "").replace(/đ/g, "d") };
}

const toWords = (text: string) =>
  text.normalize("NFC").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean).map(toWord);

function starts(word: Word, typed: Word) {
  if (!typed.tones && typed.shaped === typed.plain) return word.plain.startsWith(typed.plain);
  return word.shaped.startsWith(typed.shaped) && (!typed.tones || word.tones.includes(typed.tones));
}

type Entry = { words: Word[]; place: Place };

function matching(entries: Entry[], typed: Word[]) {
  const leading: Place[] = [];
  const others: Place[] = [];
  for (const { words, place } of entries) {
    if (typed.every((part, i) => words[i] && starts(words[i], part))) leading.push(place);
    else if (others.length < LIMIT && typed.every((part) => words.some((word) => starts(word, part)))) others.push(place);
    if (leading.length === LIMIT) break;
  }
  return [...leading, ...others].slice(0, LIMIT);
}

export function buildPlaceIndex({ areas, famous, places }: PlaceData): PlaceIndex {
  const entries = places.map(([name, area, type]) => ({ words: toWords(name), place: { name, area: areas[area], type } }));
  const wellKnown = entries.slice(0, famous);
  const rest = entries.slice(famous);

  return {
    search(query) {
      if (query.normalize("NFC").trim().length < MIN_LENGTH) return [];
      const typed = toWords(query);
      if (!typed.length) return [];
      const found = matching(wellKnown, typed);
      return found.length === LIMIT ? found : [...found, ...matching(rest, typed)].slice(0, LIMIT);
    },
  };
}

let loading: Promise<PlaceIndex> | null = null;

export function loadPlaceIndex(): Promise<PlaceIndex> {
  loading ??= import("./places.json")
    .then((module) => buildPlaceIndex(module.default as unknown as PlaceData))
    .catch((error) => {
      loading = null;
      throw error;
    });
  return loading;
}
