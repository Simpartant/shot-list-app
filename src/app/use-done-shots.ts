import { useState } from "react";
import type { PlaceType } from "@/lib/shots/detect";
import { LABELS, type ShotId } from "@/lib/shots/suggestions";

const normalize = (location: string) => location.trim().toLowerCase().normalize("NFC");
const keyFor = (location: string) => `shot-done:${normalize(location)}`;
const typeKey = (location: string) => `shot-type:${normalize(location)}`;

/** Loại người dùng đã tự chọn cho địa điểm này; undefined nếu chưa chọn. */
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
    // Không lưu được thì lần sau đoán lại.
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

/** Cảnh đã quay của một địa điểm. Chỉ gọi khi đã có kết quả, tức là trên trình duyệt. */
export function useDoneShots(location: string) {
  // Giữ trong bộ nhớ để vẫn đánh dấu được khi trình duyệt không cho lưu.
  const [marks, setMarks] = useState<Record<string, ShotId[]>>({});
  const key = keyFor(location);
  const current = () => marks[key] ?? read(key);
  const ids = location ? current() : [];

  function toggle(id: ShotId) {
    // Đọc lại lúc bấm để không ghi đè dấu vừa đánh ở tab khác.
    const now = current();
    const next = now.includes(id) ? now.filter((other) => other !== id) : [...now, id];
    const rest = { ...marks };
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      delete rest[key];
    } catch {
      // Hết chỗ hoặc bị chặn: giữ dấu trong phiên này.
      rest[key] = next;
    }
    setMarks(rest);
  }

  return { done: new Set(ids), toggle };
}
