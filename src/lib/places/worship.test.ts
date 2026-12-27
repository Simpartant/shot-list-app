import { expect, test } from "vitest";
import { suggestShots } from "@/lib/shots/suggestions";
import { parsePlaces } from "./search";
import { worshipType } from "./worship.mjs";

test.each([
  ["christian", "Đức Mẹ La Vang", "church"],
  [undefined, "Nhà thờ Đức Bà", "church"],
  ["buddhist", "Nhà Thờ Tin Lành Phú Cường", "church"],
  ["christian", "Đền Thánh Giuse", "church"],
  ["vietnamese_folk", "Đền Thánh Trần", "temple"],
  ["christian", "Nhà thờ họ Nguyễn", "temple"],
  ["christian", "Nhà thờ Họ Đạo Mỹ Tho", "church"],
  [undefined, "Từ đường họ Lê", "temple"],
  ["buddhist;taoist", "Vạn Thủy Tự", "temple"],
  [undefined, "Chùa Một Cột", "temple"],
  ["caodaism", "Thánh thất Tây Ninh", "landmark"],
  ["muslim", "Thánh đường Al-Mukarramah", "landmark"],
  [undefined, "Buddha", "landmark"],
])("đạo %s, tên %s → %s", (religion, name, expected) => {
  expect(worshipType(religion, name)).toBe(expected);
});

test("kết quả bản đồ phân loại theo thông tin đạo", () => {
  const item = (name: string, religion?: string) => ({
    name, category: "amenity", type: "place_of_worship", extratags: religion ? { religion } : null,
  });
  expect(parsePlaces([item("Đức Bà", "christian"), item("Vĩnh Nghiêm", "buddhist"), item("Nhà thờ Lớn")]).map((p) => p.type))
    .toEqual(["church", "temple", "church"]);
});

test("cảnh nhà thờ không nhắc hương, nến hay chắp tay", () => {
  const { placeLabel, shots } = suggestShots("Nhà thờ Đức Bà");
  expect(placeLabel).toBe("Nhà thờ");
  const text = JSON.stringify(shots.map(({ title, what, how, helper }) => [title, what, how, helper]));
  expect(text).not.toMatch(/hương|nến|chắp tay/i);
});
