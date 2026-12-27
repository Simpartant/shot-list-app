import { useState } from "react";
import type { ShotId } from "@/lib/shots/suggestions";

const keyFor = (location: string) => `shot-done:${location.trim().toLowerCase().normalize("NFC")}`;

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
  const ids = location ? (marks[key] ?? read(key)) : [];

  function toggle(id: ShotId) {
    const next = ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];
    setMarks({ ...marks, [key]: next });
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Hết chỗ hoặc bị chặn: giữ dấu trong phiên này.
    }
  }

  return { done: new Set(ids), toggle };
}
