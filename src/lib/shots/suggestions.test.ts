import { expect, test } from "vitest";
import { LABELS, suggestShots } from "./suggestions";
import type { PlaceType } from "./detect";

test.each([...(Object.keys(LABELS) as PlaceType[]), null])(
  "%s: 2 cảnh, 2 chi tiết, 1 người, không trùng cỡ cảnh + góc máy",
  (type) => {
    const { shots } = suggestShots("x", type);
    expect(shots.map((s) => s.subject).sort()).toEqual(["detail", "detail", "person", "scene", "scene"]);
    for (const s of shots)
      for (const v of [s.title, s.what, s.how, s.size, s.angle, s.composition]) expect(v.trim()).not.toBe("");
    for (const s of shots) expect(s.seconds).toBeGreaterThan(0);
    expect(new Set(shots.map((s) => `${s.size}|${s.angle}`)).size).toBe(5);
  },
);

test("loại chọn tay thắng tên; bỏ trống thì đoán theo tên", () => {
  expect(suggestShots("bãi biển").placeLabel).toBe("Bãi biển");
  expect(suggestShots("bãi biển", "market").placeLabel).toBe("Chợ");
  expect(suggestShots("sân bay")).toMatchObject({ placeType: null, placeLabel: null });
});
