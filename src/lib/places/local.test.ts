import { expect, test, vi } from "vitest";
import { buildPlaceIndex, type PlaceData } from "./local";

const data: PlaceData = {
  areas: ["Thành phố Hồ Chí Minh", "Tỉnh Khánh Hòa"],
  famous: 0,
  places: [
    ["Chùa Cầu Bến Thủy", 1, "temple"],
    ["Chợ Bến Thành", 0, "market"],
    ["Công viên Hòa Bình", 0, "nature"],
    ["Bến Thành Tower", 0, "landmark"],
    ["Chợ Đầm 1", 1, "market"],
    ["Chợ Đầm 2", 1, "market"],
    ["Chợ Đầm 3", 1, "market"],
    ["Chợ Đầm 4", 1, "market"],
    ["Chợ Đầm 5", 1, "market"],
    ["Chợ Đầm 6", 1, "market"],
  ],
};
const index = buildPlaceIndex(data);
const names = (query: string) => index.search(query).map((place) => place.name);

test.each(["bến th", "ben th", "BẾN TH", "bến th".normalize("NFD"), "cho ben", "cho bê"])("%s ra Chợ Bến Thành", (query) => {
  expect(names(query)).toContain("Chợ Bến Thành");
});

test("gõ có dấu thì phải đúng dấu", () => {
  expect(names("bèn")).toEqual([]);
  expect(names("chổ ben")).toEqual([]);
});

test("đặt dấu thanh kiểu cũ hay mới đều khớp", () => {
  expect(names("hoà bình")).toEqual(["Công viên Hòa Bình"]);
  expect(names("hòa bình")).toEqual(["Công viên Hòa Bình"]);
});

test("tên bắt đầu bằng chữ đã gõ đứng trước, giữ thứ tự dữ liệu trong mỗi nhóm", () => {
  expect(names("ben th")).toEqual(["Bến Thành Tower", "Chùa Cầu Bến Thủy", "Chợ Bến Thành"]);
});

test("tối đa 5 nơi, kèm tỉnh và loại", () => {
  expect(names("chợ đầm")).toHaveLength(5);
  expect(index.search("chợ đầm")[0]).toEqual({ name: "Chợ Đầm 1", area: "Tỉnh Khánh Hòa", type: "market" });
});

test.each(["", "  ", "be", "!!!"])("%j thì không gợi ý", (query) => {
  expect(names(query)).toEqual([]);
});

test("tải lỗi thì lần sau tải lại", async () => {
  vi.doMock("./places.json", () => {
    throw new Error("offline");
  });
  vi.resetModules();
  const { loadPlaceIndex } = await import("./local");
  await expect(loadPlaceIndex()).rejects.toThrow();
  vi.doMock("./places.json", () => ({ default: data }));
  vi.resetModules();
  await expect(loadPlaceIndex()).resolves.toBeTruthy();
});

test("danh sách thật đủ 34 tỉnh, đủ 6 loại, không trùng, tìm được nơi quen thuộc", async () => {
  const real = (await vi.importActual<{ default: PlaceData }>("./places.json")).default;
  expect(real.areas).toHaveLength(34);
  expect(new Set(real.places.map(([, , type]) => type))).toEqual(new Set(["temple", "church", "market", "beach", "lake", "nature", "landmark"]));
  expect(new Set(real.places.map(([name, area]) => `${name}|${area}`)).size).toBe(real.places.length);
  expect(real.famous).toBeGreaterThan(0);
  for (const typed of ["ben th", "bến th"]) expect(buildPlaceIndex(real).search(typed)[0].name).toBe("Chợ Bến Thành");
});

test("nơi nổi tiếng đứng trước, kể cả khi tên không bắt đầu bằng chữ đã gõ", () => {
  const ranked = buildPlaceIndex({ ...data, famous: 2 }).search("ben th");
  expect(ranked.map((place) => place.name)).toEqual(["Chùa Cầu Bến Thủy", "Chợ Bến Thành", "Bến Thành Tower"]);
});
