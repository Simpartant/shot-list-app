import { expect, test } from "vitest";
import { suggestShots } from "./suggestions";

test.each(["quán cà phê", "bãi biển", "hẻm", "phòng ngủ", "rừng", "sân bay"])(
  "%s: 5 gợi ý đủ trường, không trùng cỡ cảnh + góc máy",
  (input) => {
    const { shots } = suggestShots(input);
    expect(shots).toHaveLength(5);
    for (const s of shots)
      for (const v of [s.title, s.size, s.angle, s.composition])
        expect(v.trim()).not.toBe("");
    expect(new Set(shots.map((s) => `${s.size}|${s.angle}`)).size).toBe(5);
  },
);

test("trả nhãn loại, hoặc null khi không nhận ra", () => {
  expect(suggestShots("bãi biển").placeLabel).toBe("Bãi biển");
  expect(suggestShots("sân bay")).toMatchObject({ placeType: null, placeLabel: null });
});
