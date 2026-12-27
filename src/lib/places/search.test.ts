import { expect, test } from "vitest";
import { parsePlaces, placeTypeFromOsm } from "./search";

test.each([
  ["amenity", "cafe", "cafe"],
  ["natural", "beach", "beach"],
  ["highway", "residential", "street"],
  ["amenity", "marketplace", "market"],
  ["amenity", "place_of_worship", "temple"],
  ["natural", "water", "lake"],
  ["water", "lake", "lake"],
  ["man_made", "bridge", "landmark"],
  ["leisure", "park", "nature"],
  ["tourism", "hotel", "indoor"],
  ["shop", "convenience", null],
])("%s=%s → %s", (key, value, expected) => {
  expect(placeTypeFromOsm(key, value)).toBe(expected);
});

test("đọc kết quả Photon, bỏ mục không tên và mục trùng", () => {
  const feature = { properties: { name: "Chợ Bến Thành", osm_key: "amenity", osm_value: "marketplace", city: "Thành phố Hồ Chí Minh", country: "Việt Nam" } };
  expect(parsePlaces({ features: [feature, feature, { properties: {} }] })).toEqual([
    { name: "Chợ Bến Thành", area: "Thành phố Hồ Chí Minh, Việt Nam", type: "market" },
  ]);
  expect(parsePlaces(null)).toEqual([]);
});
