import { expect, test } from "vitest";
import { LABELS, suggestShots } from "./suggestions";
import type { PlaceType } from "./detect";

const SIZES = { intro: ["Toàn cảnh"], wide: ["Toàn cảnh"], medium: ["Trung cảnh"], close: ["Cận cảnh", "Đặc tả"] };

test.each([...(Object.keys(LABELS) as PlaceType[]), null])("%s: đúng công thức 9 shot", (type) => {
  const { story, shots } = suggestShots("x", type);
  expect(story).not.toBe("");
  expect(shots.map((s) => s.group)).toEqual(["intro", "intro", "wide", "wide", "medium", "medium", "close", "close", "special"]);
  expect(new Set(shots.map((s) => s.id)).size).toBe(9);
  expect(new Set(shots.map((s) => s.title)).size).toBe(9);
  for (const s of shots) {
    for (const v of [s.title, s.what, s.how, s.size, s.angle, s.composition]) expect(v.trim()).not.toBe("");
    expect(s.seconds).toBeGreaterThan(0);
    if (s.group !== "special") expect(SIZES[s.group], s.title).toContain(s.size);
  }
});

test("loại chọn tay thắng tên; bỏ trống thì đoán theo tên", () => {
  expect(suggestShots("bãi biển").placeLabel).toBe("Bãi biển");
  expect(suggestShots("bãi biển", "market").placeLabel).toBe("Chợ");
  expect(suggestShots("sân bay")).toMatchObject({ placeType: null, placeLabel: null });
});
