import { expect, test } from "vitest";
import { buildData, toEntry } from "../../../scripts/build-places.mjs";

const element = (tags: Record<string, string>) => ({ tags });

test.each([
  [{ name: "Chợ Bến Thành", amenity: "marketplace", tourism: "attraction" }, "market"],
  [{ name: "Chùa Một Cột", amenity: "place_of_worship", historic: "yes" }, "temple"],
  [{ name: "Bãi biển Mỹ Khê", natural: "beach" }, "beach"],
  [{ name: "Hồ Tây", natural: "water", water: "lake" }, "lake"],
  [{ name: "Công viên Thống Nhất", leisure: "park" }, "nature"],
  [{ name: "Cầu Vàng", man_made: "bridge", wikidata: "Q1" }, "landmark"],
])("%j → %s", (tags, type) => {
  expect(toEntry(element(tags))?.type).toBe(type);
});

test.each<Record<string, string>>([
  { name: "Chợ", amenity: "marketplace" },
  { name: "Công viên", leisure: "park" },
  { name: "Hồ", natural: "water" },
  { name: "Sông Hồng", natural: "water", water: "river" },
  { name: "Kênh Tẻ", natural: "water", water: "canal" },
  { name: "Cao tốc", man_made: "bridge", wikidata: "Q2", highway: "motorway" },
  { name: "Cầu sắt", man_made: "bridge", wikidata: "Q3", railway: "rail" },
  { amenity: "marketplace" },
])("bỏ %j", (tags) => {
  expect(toEntry(element(tags))).toBeNull();
});

test("gộp mục trùng tên trong một tỉnh, nơi nổi tiếng đứng trước", () => {
  const data = buildData([
    {
      area: "Hà Nội",
      elements: [
        element({ name: "Chợ Hôm", amenity: "marketplace" }),
        element({ name: "Cầu Long Biên", man_made: "bridge", wikidata: "Q4" }),
        element({ name: "Cầu Long Biên", man_made: "bridge", wikidata: "Q4" }),
      ],
    },
  ]);
  expect(data).toEqual({ areas: ["Hà Nội"], famous: 1, places: [["Cầu Long Biên", 0, "landmark"], ["Chợ Hôm", 0, "market"]] });
});
