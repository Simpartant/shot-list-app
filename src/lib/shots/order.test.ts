import { expect, test } from "vitest";
import type { PlaceType } from "./detect";
import { sections } from "./order";
import { LABELS, suggestShots } from "./suggestions";

const TYPES = [...(Object.keys(LABELS) as PlaceType[]), null];

test.each(TYPES)("%s: đỡ mất công giữ đủ 9 cảnh, mỗi nhóm theo thứ tự video", (type) => {
  const { shots } = suggestShots("x", type);
  const groups = sections(shots, "easy");
  expect(groups.map((g) => g.title)).toEqual(["Cầm tay: cảnh rộng", "Kê máy hoặc có bạn trong khung", "Cầm tay: cận cảnh"]);
  const ids = groups.flatMap((g) => g.shots.map((s) => s.id));
  expect([...ids].sort()).toEqual(shots.map((s) => s.id).sort());
  for (const group of groups) {
    const at = group.shots.map((s) => shots.indexOf(s));
    expect(at).toEqual([...at].sort((a, b) => a - b));
  }
});

test("chợ: cảnh rộng cầm tay, rồi cảnh kê máy, rồi cận cảnh", () => {
  const { shots } = suggestShots("x", "market");
  expect(sections(shots, "easy").map((g) => g.shots.map((s) => shots.indexOf(s) + 1))).toEqual([[1, 2, 5, 6], [3, 4, 9], [7, 8]]);
});

test("theo video thì không đổi gì", () => {
  const { shots } = suggestShots("x", "cafe");
  expect(sections(shots, "video")).toEqual([{ title: null, shots }]);
});
