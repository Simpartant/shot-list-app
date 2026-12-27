import { useState } from "react";
import type { PlaceType } from "@/lib/shots/detect";
import { LABELS, type ShotId } from "@/lib/shots/suggestions";

const normalize = (location: string) => location.trim().toLowerCase().normalize("NFC");
const keyFor = (location: string) => `shot-done:${normalize(location)}`;
const typeKey = (location: string) => `shot-type:${normalize(location)}`;

export function readType(location: string): PlaceType | null | undefined {
  try {
    const value = window.localStorage.getItem(typeKey(location));
    if (value === "general") return null;
    return value && value in LABELS ? (value as PlaceType) : undefined;
  } catch {
    return undefined;
  }
}

export function saveType(location: string, type: PlaceType | null) {
  try {
    window.localStorage.setItem(typeKey(location), type ?? "general");
  } catch {
  }
}

function read(key: string): ShotId[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? (value as ShotId[]) : [];
  } catch {
    return [];
  }
}

export function useDoneShots(location: string) {
  const [marks, setMarks] = useState<Record<string, ShotId[]>>({});
  const key = keyFor(location);
  const current = () => marks[key] ?? read(key);
  const ids = location ? current() : [];

  function toggle(id: ShotId) {
    const now = current();
    const next = now.includes(id) ? now.filter((other) => other !== id) : [...now, id];
    const rest = { ...marks };
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      delete rest[key];
    } catch {
      rest[key] = next;
    }
    setMarks(rest);
  }

  return { done: new Set(ids), toggle };
}
