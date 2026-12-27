import { afterEach, expect, test, vi } from "vitest";
import { createPlaceSearch, parsePlaces, placeTypeFromOsm } from "./search";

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
  ["tourism", "hotel", "hotel"],
  ["tourism", "guest_house", "hotel"],
  ["tourism", "hostel", "hotel"],
  ["tourism", "motel", "hotel"],
  ["leisure", "resort", "hotel"],
  ["amenity", "restaurant", "restaurant"],
  ["amenity", "fast_food", "restaurant"],
  ["amenity", "food_court", "restaurant"],
  ["shop", "convenience", null],
])("%s=%s → %s", (key, value, expected) => {
  expect(placeTypeFromOsm(key, value)).toBe(expected);
});

const item = { name: "Chợ Bến Thành", category: "amenity", type: "marketplace", address: { city: "Thành phố Hồ Chí Minh", country: "Việt Nam" } };
const signal = () => new AbortController().signal;

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test("đọc kết quả Nominatim, bỏ mục không tên và mục trùng", () => {
  expect(parsePlaces([item, item, { name: "" }])).toEqual([
    { name: "Chợ Bến Thành", area: "Thành phố Hồ Chí Minh, Việt Nam", type: "market" },
  ]);
  expect(parsePlaces(null)).toEqual([]);
});

test("gọi Nominatim với tiếng Việt, tối đa 5 kết quả, ưu tiên Việt Nam", async () => {
  const fetchMock = vi.fn(async (url: string) => Response.json(url ? [item] : []));
  vi.stubGlobal("fetch", fetchMock);
  await createPlaceSearch()("chợ", signal());
  const url = new URL(fetchMock.mock.calls[0][0]);
  expect(url.origin + url.pathname).toBe("https://nominatim.openstreetmap.org/search");
  expect(Object.fromEntries(url.searchParams)).toEqual({
    q: "chợ", format: "jsonv2", limit: "5", addressdetails: "1", extratags: "1", "accept-language": "vi", viewbox: "102,24,110,8",
  });
});

test("câu đã tìm thì không gọi lại, câu lỗi thì được gọi lại", async () => {
  vi.useFakeTimers();
  const fetchMock = vi.fn(async () => Response.json([item]));
  fetchMock.mockResolvedValueOnce(new Response("", { status: 429 }));
  vi.stubGlobal("fetch", fetchMock);
  const search = createPlaceSearch();
  await expect(search("chợ", signal())).rejects.toThrow("429");
  const retry = search("chợ", signal());
  await vi.advanceTimersByTimeAsync(1000);
  await retry;
  await search("chợ", signal());
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("hai lần gọi cách nhau ít nhất 1 giây", async () => {
  vi.useFakeTimers();
  const fetchMock = vi.fn(async () => Response.json([]));
  vi.stubGlobal("fetch", fetchMock);
  const search = createPlaceSearch();
  await search("một", signal());
  const second = search("hai", signal());
  await vi.advanceTimersByTimeAsync(999);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  await second;
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
