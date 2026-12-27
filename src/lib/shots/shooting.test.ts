import { expect, test } from "vitest";
import { howFor, needsStand, nextUnshot } from "./shooting";
import { suggestShots, LABELS } from "./suggestions";
import { TRANSITIONS } from "./transitions";
import type { PlaceType } from "./detect";

const TYPES = [...(Object.keys(LABELS) as PlaceType[]), null];
const { shots } = suggestShots("x", "cafe");
const ids = shots.map((s) => s.id);

test("cảnh kế là cảnh chưa quay tiếp theo, quay vòng, hết thì null", () => {
  expect(nextUnshot(shots, new Set(), ids[0])).toBe(ids[1]);
  expect(nextUnshot(shots, new Set([ids[1]]), ids[0])).toBe(ids[2]);
  expect(nextUnshot(shots, new Set([ids[8]]), ids[7])).toBe(ids[0]);
  expect(nextUnshot(shots, new Set(ids.slice(1)), ids[0])).toBeNull();
  expect(nextUnshot(shots, new Set(ids), ids[0])).toBeNull();
});

test.each(TYPES)("%s: câu cho người quay giúp đi với cảnh kê máy", (type) => {
  for (const shot of suggestShots("x", type).shots) {
    if (shot.helper) {
      if (!["street-5", "general-5"].includes(shot.id)) expect(needsStand(shot, "solo"), shot.title).toBe(true);
      expect(needsStand(shot, "duo"), shot.title).toBe(false);
      expect(howFor(shot, "duo")).toBe(shot.helper);
    }
    expect(howFor(shot, "solo")).toBe(shot.how);
    expect(shot.how).not.toMatch(/nhờ |Đi sau bạn đi cùng/);
  }
});

test.each(TYPES)("%s: 8 cách chuyển, nhiều nhất 3 cách khác cắt thẳng, lia nhanh chỉ giữa hai cảnh cầm tay", (type) => {
  const story = suggestShots("x", type).shots;
  expect(story[8].next).toBeUndefined();
  const used = story.slice(0, 8).map((s) => s.next!);
  for (const id of used) expect(TRANSITIONS[id]).toBeDefined();
  expect(new Set(used.filter((id) => id !== "cut")).size).toBeLessThanOrEqual(3);
  story.forEach((shot, i) => {
    if (shot.next !== "whip") return;
    expect(needsStand(shot, "solo"), shot.title).toBe(false);
    expect(needsStand(story[i + 1], "solo"), story[i + 1].title).toBe(false);
  });
});
