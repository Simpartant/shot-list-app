import { expect, test } from "vitest";
import { defaultShot } from "./view";
import { suggestShots } from "./suggestions";

const { shots } = suggestShots("x", "cafe");
const ids = shots.map((s) => s.id);

test("mặc định là cảnh chưa quay đầu tiên, quay hết thì cảnh 1", () => {
  expect(defaultShot(shots, new Set())).toBe(ids[0]);
  expect(defaultShot(shots, new Set([ids[0], ids[1], ids[3]]))).toBe(ids[2]);
  expect(defaultShot(shots, new Set(ids))).toBe(ids[0]);
});
