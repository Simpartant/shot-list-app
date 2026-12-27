import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ShotSuggester } from "./shot-suggester";

vi.mock("@/lib/places/places.json", () => ({
  default: {
    areas: ["TP HCM"],
    famous: 0,
    places: [
      ["Chợ Bến Thành", 0, "market"],
      ["Chùa Vĩnh Nghiêm", 0, "temple"],
      ["Bãi biển Cần Giờ", 0, "beach"],
      ["Hồ Con Rùa", 0, "lake"],
      ["Công viên Tao Đàn", 0, "nature"],
      ["Cầu Ánh Sao", 0, "landmark"],
    ],
  },
}));

const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async (url) => {
  if (url.includes("nominatim"))
    return Response.json([{ name: "Chợ Bến Thành", category: "amenity", type: "marketplace", address: { city: "TP HCM" } }]);
  return Response.json({ query: { pages: { 1: { index: 1, title: "File:Cho.jpg", imageinfo: [{ thumburl: "https://upload.wikimedia.org/c.jpg", descriptionurl: "https://commons.wikimedia.org/wiki/File:Cho.jpg" }] } } } });
});

beforeEach(() => vi.stubGlobal("fetch", fetchMock));
afterEach(() => {
  cleanup();
  localStorage.clear();
  fetchMock.mockClear();
  vi.unstubAllGlobals();
});

function submit(value: string) {
  const input = screen.getByLabelText("Địa điểm quay");
  fireEvent.change(input, { target: { value } });
  fireEvent.submit(input.closest("form")!);
}

test("gửi địa điểm thì hiện 9 cảnh và ghi chú dữ liệu mẫu", () => {
  render(<ShotSuggester />);
  submit("  bãi biển  ");
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
  expect(screen.getByText(/Dữ liệu mẫu/)).toBeTruthy();
});

test("để trống thì báo lỗi và giữ kết quả cũ", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  submit("   ");
  expect(screen.getByText("Nhập địa điểm quay")).toBeTruthy();
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
});

test("không nhận ra loại thì nói rõ", () => {
  render(<ShotSuggester />);
  submit("sân bay");
  expect(screen.getByText(/Chưa nhận ra loại địa điểm/)).toBeTruthy();
});

test("ô nhập giới hạn 100 ký tự", () => {
  render(<ShotSuggester />);
  expect(screen.getByLabelText("Địa điểm quay").getAttribute("maxlength")).toBe("100");
});

test("lỗi để trống đưa con trỏ về ô nhập và biến mất khi gõ lại", () => {
  render(<ShotSuggester />);
  submit(" ");
  const input = screen.getByLabelText("Địa điểm quay");
  expect(document.activeElement).toBe(input);
  fireEvent.change(input, { target: { value: "b" } });
  expect(screen.queryByText("Nhập địa điểm quay")).toBeNull();
});

test("chỉ đọc một dòng trạng thái ngắn, không đọc cả danh sách", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  const status = screen.getByRole("status");
  expect(status.textContent).toBe("Có 9 gợi ý cho bãi biển");
  expect(status.querySelector("li")).toBeNull();
});

const input = () => screen.getByLabelText("Địa điểm quay");
const typeSelect = () => screen.getByLabelText("Loại địa điểm") as HTMLSelectElement;
const chooseType = (value: string) => fireEvent.change(typeSelect(), { target: { value } });
const type = (value: string) => fireEvent.change(input(), { target: { value } });
const searchButton = () => screen.queryByRole("button", { name: "Tìm địa điểm" });
const findPlace = async (value: string) => {
  type(value);
  fireEvent.click(await screen.findByRole("button", { name: "Tìm địa điểm" }));
};

test("chọn địa điểm bằng bàn phím thì có gợi ý đúng loại và ảnh", async () => {
  render(<ShotSuggester />);
  await findPlace("Chợ Lạ");
  await screen.findByRole("option", { name: /^(?!Tìm)/ });
  fireEvent.keyDown(input(), { key: "ArrowDown" });
  fireEvent.keyDown(input(), { key: "Enter" });
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Chợ Bến Thành");
  expect(typeSelect().value).toBe("market");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(await screen.findByAltText("Cho")).toBeTruthy();
});

test("gõ tay rồi gửi thì không gọi ảnh", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(fetchMock).not.toHaveBeenCalled();
});

test("đổi loại thì đổi bộ cảnh", () => {
  render(<ShotSuggester />);
  submit("sân bay");
  chooseType("market");
  expect(screen.getByText(/Rổ cà chua đầy màu/)).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("Có 9 gợi ý cho sân bay");
});

test("mất mạng thì báo, vẫn gửi tay được", async () => {
  fetchMock.mockRejectedValueOnce(new TypeError("offline"));
  render(<ShotSuggester />);
  await findPlace("biển lạ");
  expect(await screen.findByText(/Không tìm được địa điểm/)).toBeTruthy();
  fireEvent.submit(input().closest("form")!);
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
});

test("gửi lại địa điểm vừa chọn thì giữ loại, ảnh và chỉ tìm ảnh theo tên", async () => {
  render(<ShotSuggester />);
  await findPlace("Chợ Lạ");
  fireEvent.click(await screen.findByRole("option", { name: /^(?!Tìm)/ }));
  await screen.findByAltText("Cho");
  chooseType("landmark");
  fireEvent.submit(input().closest("form")!);
  expect(typeSelect().value).toBe("landmark");
  expect(screen.getByAltText("Cho")).toBeTruthy();
  const url = new URL(fetchMock.mock.calls.at(-1)![0]);
  expect(url.searchParams.get("gsrsearch")).toBe("Chợ Bến Thành filetype:bitmap");
});

test("rời ô nhập không làm mất thông báo (nút gửi không bị nhảy)", async () => {
  fetchMock.mockRejectedValueOnce(new TypeError("offline"));
  render(<ShotSuggester />);
  await findPlace("biển lạ");
  await screen.findByText(/Không tìm được địa điểm/);
  fireEvent.blur(input());
  expect(screen.getByText(/Không tìm được địa điểm/)).toBeTruthy();
});

const openOptions = () => fireEvent.click(screen.getByRole("button", { name: "Tùy chọn" }));
const closeOptions = () => fireEvent.click(screen.getByRole("button", { name: "Xong" }));
const choose = (label: string) => {
  openOptions();
  fireEvent.click(screen.getByLabelText(label));
  closeOptions();
};
const toggleGuides = () => {
  openOptions();
  fireEvent.click(screen.getByRole("button", { name: "Đường bố cục trên hình" }));
  closeOptions();
};
const openShot = (n: number) => fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${n}\\s*\\.`) }));
const wideScreen = () =>
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), addEventListener() {}, removeEventListener() {} }));
const shotBox = (n: number) => screen.getByRole("checkbox", { name: `Đã quay cảnh ${n}` }) as HTMLInputElement;

test("đánh dấu đã quay thì đếm, lưu lại và còn sau khi mở lại", () => {
  const first = render(<ShotSuggester />);
  submit("bãi biển");
  fireEvent.click(shotBox(3));
  expect(screen.getByText(/Đã quay 1\/9/)).toBeTruthy();
  first.unmount();

  render(<ShotSuggester />);
  submit("Bãi Biển");
  expect(shotBox(3).checked).toBe(true);
  submit("quán cà phê");
  expect(screen.getByText(/Đã quay 0\/9/)).toBeTruthy();
});

test("trình duyệt không cho lưu vẫn đánh dấu được", () => {
  const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("quota");
  });
  render(<ShotSuggester />);
  submit("bãi biển");
  fireEvent.click(shotBox(1));
  expect(shotBox(1).checked).toBe(true);
  spy.mockRestore();
});

test("mở lại địa điểm thì giữ loại đã tự chọn cùng dấu đã quay", () => {
  const first = render(<ShotSuggester />);
  submit("Bến Thành");
  chooseType("market");
  fireEvent.click(shotBox(2));
  first.unmount();

  render(<ShotSuggester />);
  submit("Bến Thành");
  expect(typeSelect().value).toBe("market");
  expect(shotBox(2).checked).toBe(true);
});

test("không ghi đè dấu được đánh ở tab khác", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  fireEvent.click(shotBox(1));
  const saved: string[] = JSON.parse(localStorage.getItem("shot-done:bãi biển")!);
  localStorage.setItem("shot-done:bãi biển", JSON.stringify([...saved, "beach-7"]));
  fireEvent.click(shotBox(2));
  expect(JSON.parse(localStorage.getItem("shot-done:bãi biển")!)).toHaveLength(3);
});

test("bấm tên bố cục thì mở giải thích, bấm lại thì đóng", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  openShot(1);
  const button = screen.getAllByRole("button", { name: /^Bố cục:/ })[0];
  expect(button.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("Cách làm trên điện thoại")).toBeTruthy();
  fireEvent.click(button);
  expect(screen.queryByText("Cách làm trên điện thoại")).toBeNull();
});

test("đường bố cục trong Tùy chọn phủ mọi hình rồi gỡ đi", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(screen.queryAllByTestId("composition-overlay")).toHaveLength(0);
  toggleGuides();
  expect(screen.getAllByTestId("composition-overlay")).toHaveLength(9);
  const drawn = screen.getAllByTestId("composition-overlay").map((overlay) => overlay.getAttribute("data-layout"));
  expect(new Set(drawn).size).toBeGreaterThanOrEqual(4);
  expect(screen.queryByText("Gần")).toBeNull();
  openShot(8);
  expect(screen.getAllByText("Gần")).toHaveLength(1);
  toggleGuides();
  expect(screen.queryAllByTestId("composition-overlay")).toHaveLength(0);
});

const heading = () => screen.getByRole("heading", { level: 3, name: /^\d\./ }).textContent;

test("điện thoại: lúc đầu không cảnh nào mở, chạm thì mở, chạm lại thì đóng", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(screen.queryByRole("article")).toBeNull();
  openShot(3);
  expect(heading()).toMatch(/^3\./);
  openShot(3);
  expect(screen.queryByRole("article")).toBeNull();
});

test("đánh dấu cảnh đang xem không làm nhảy sang cảnh khác", () => {
  wideScreen();
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(heading()).toMatch(/^1\./);
  fireEvent.click(shotBox(1));
  expect(heading()).toMatch(/^1\./);
  expect(shotBox(1).checked).toBe(true);
});

test("máy tính: mở lại thì chọn sẵn cảnh chưa quay đầu tiên", () => {
  wideScreen();
  localStorage.setItem("shot-done:bãi biển", JSON.stringify(["beach-1"]));
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(heading()).toMatch(/^2\./);
});

test("có kết quả thì bỏ nút Gợi ý góc quay, không còn nút lọc nhóm", () => {
  render(<ShotSuggester />);
  expect(screen.getByRole("button", { name: "Gợi ý góc quay" })).toBeTruthy();
  submit("bãi biển");
  expect(screen.queryByRole("button", { name: "Gợi ý góc quay" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Cận" })).toBeNull();
  expect(screen.queryByRole("radio", { name: "Một mình" })).toBeNull();
});

test("thứ tự quay nằm ngay trên danh sách, không nằm trong Tùy chọn", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(screen.getByRole("radio", { name: "Theo video" })).toBeTruthy();
  openOptions();
  expect(within(screen.getByRole("dialog")).queryByRole("radio", { name: "Đỡ mất công" })).toBeNull();
});

test("đóng Tùy chọn thì focus về nút Tùy chọn", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  openOptions();
  closeOptions();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Tùy chọn" }));
});

test("tự chọn loại Chung thì không còn báo chưa nhận ra", () => {
  render(<ShotSuggester />);
  submit("sân bay");
  chooseType("market");
  chooseType("general");
  expect(screen.queryByText(/Chưa nhận ra/)).toBeNull();
});

test("màn rộng: chi tiết nằm ngoài danh sách và chỉ có một bản", () => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), addEventListener() {}, removeEventListener() {} }));
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("list", { name: "Danh sách cảnh" }).contains(screen.getByRole("article"))).toBe(false);
});

test("màn rộng: bấm lại cảnh đang chọn rồi gõ thì focus không bị cướp", () => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), addEventListener() {}, removeEventListener() {} }));
  render(<ShotSuggester />);
  submit("bãi biển");
  fireEvent.click(screen.getByRole("button", { name: /^1\s*\./ }));
  const box = screen.getByLabelText("Địa điểm quay");
  box.focus();
  fireEvent.change(box, { target: { value: "bãi biển a" } });
  expect(document.activeElement).toBe(box);
});

const shoot = () => fireEvent.click(screen.getByRole("button", { name: "Bắt đầu quay" }));
const dialog = () => screen.getByRole("dialog", { name: "Chế độ quay" });
const press = (name: string) => fireEvent.click(within(dialog()).getByRole("button", { name }));
const title = () => within(dialog()).getByRole("heading", { level: 2 }).textContent;

test("chế độ quay: đánh dấu thì sang cảnh kế, bỏ qua thì quay lại sau, đủ thì báo xong", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  shoot();
  expect(within(dialog()).getByRole("status").textContent).toBe("Cảnh 1 / 9");
  press("Đã quay, sang cảnh kế");
  expect(within(dialog()).getByRole("status").textContent).toBe("Cảnh 2 / 9");
  const skipped = title();
  press("Bỏ qua");
  for (let i = 3; i <= 9; i++) press("Đã quay, sang cảnh kế");
  expect(title()).toBe(skipped);
  press("Đã quay, sang cảnh kế");
  expect(within(dialog()).getByText("Đã quay đủ 9 cảnh")).toBeTruthy();
});

test("chế độ quay đóng bằng nút và bằng nút quay lại, dấu dùng chung với danh sách", async () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  shoot();
  press("Đã quay, sang cảnh kế");
  press("Đóng");
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(shotBox(1).checked).toBe(true);
  shoot();
  window.history.back();
  await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("đổi sang có người quay giúp thì đổi cách quay, bỏ nhãn kê máy và được nhớ", () => {
  const first = render(<ShotSuggester />);
  submit("quán cà phê");
  openShot(3);
  expect(screen.getByText(/bấm quay rồi đi ra và bước vào/)).toBeTruthy();
  expect(screen.getByText("Cần chỗ kê máy")).toBeTruthy();
  choose("Có người quay giúp");
  expect(screen.getByText(/Người quay đứng trong quán/)).toBeTruthy();
  expect(screen.queryByText("Cần chỗ kê máy")).toBeNull();
  first.unmount();
  render(<ShotSuggester />);
  submit("quán cà phê");
  openOptions();
  expect((screen.getByRole("radio", { name: "Có người quay giúp" }) as HTMLInputElement).checked).toBe(true);
});

test("cảnh trước và cảnh sau nói cùng một cách chuyển", () => {
  render(<ShotSuggester />);
  submit("quán cà phê");
  openShot(3);
  expect(screen.getByText(/Sang cảnh 4: Cắt theo hành động/)).toBeTruthy();
  expect(screen.getByText(/^Cuối cảnh: bắt đầu một động tác/)).toBeTruthy();
  openShot(4);
  expect(screen.getByText(/^Đầu cảnh: lặp lại đúng động tác/)).toBeTruthy();
});

test("đóng chế độ quay thì focus về đúng cảnh đang xem", async () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  shoot();
  press("Bỏ qua");
  press("Bỏ qua");
  press("Đóng");
  await vi.waitFor(() => expect(document.activeElement?.textContent).toMatch(/^3\./));
});

test("dòng Đang tìm không biến mất khi rời ô nhập, và nút tìm ẩn đi", async () => {
  fetchMock.mockImplementationOnce(() => new Promise<Response>(() => {}));
  render(<ShotSuggester />);
  await findPlace("biển lạ");
  fireEvent.blur(input());
  expect(screen.getByText("Đang tìm…")).toBeTruthy();
  expect(searchButton()).toBeNull();
});

test("gõ mà không bấm nút thì không gọi ra ngoài", async () => {
  vi.useFakeTimers();
  render(<ShotSuggester />);
  type("Chợ Bến Thành");
  await vi.advanceTimersByTimeAsync(2000);
  expect(fetchMock).not.toHaveBeenCalled();
  vi.useRealTimers();
});

test("chưa đủ 3 ký tự hoặc có trong danh sách thì không có nút tìm", async () => {
  render(<ShotSuggester />);
  type("ab");
  expect(searchButton()).toBeNull();
  type("ben th");
  await screen.findByRole("option", { name: /^(?!Tìm)/ });
  expect(searchButton()).toBeNull();
});

test("gõ thì gợi ý ngay từ danh sách, không gọi ra ngoài", async () => {
  render(<ShotSuggester />);
  type("ben th");
  expect((await screen.findByRole("option", { name: /^(?!Tìm)/ })).textContent).toBe("Chợ Bến ThànhChợ · TP HCM");
  expect(fetchMock).not.toHaveBeenCalled();
});

test.each([
  ["cho ben", "Chợ Bến Thành", "market"],
  ["chua vinh", "Chùa Vĩnh Nghiêm", "temple"],
  ["bai bien", "Bãi biển Cần Giờ", "beach"],
  ["ho con", "Hồ Con Rùa", "lake"],
  ["cong vien", "Công viên Tao Đàn", "nature"],
  ["cau anh", "Cầu Ánh Sao", "landmark"],
])("chọn từ danh sách: %s → 9 cảnh đúng loại", async (typed, name, placeType) => {
  render(<ShotSuggester />);
  type(typed);
  fireEvent.click(await screen.findByRole("option", { name: /^(?!Tìm)/ }));
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(name);
  expect(typeSelect().value).toBe(placeType);
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
  fireEvent.focus(input());
  expect(screen.queryByRole("listbox")).toBeNull();
});

test("bấm tìm thì kết quả Nominatim thay danh sách, sửa chữ thì quay về", async () => {
  fetchMock.mockImplementationOnce(async () => Response.json([{ name: "Chợ Bến Đò", category: "amenity", type: "marketplace" }]));
  render(<ShotSuggester />);
  await findPlace("cho xa");
  expect(await screen.findByText("Chợ Bến Đò")).toBeTruthy();
  expect(screen.queryByText("Chợ Bến Thành")).toBeNull();
  type("cho ben th");
  expect(screen.getAllByRole("option")[0].textContent).toContain("Chợ Bến Thành");
});

test("không có trong danh sách thì hiện nút tìm", async () => {
  render(<ShotSuggester />);
  type("quán cà phê lạ");
  expect(await screen.findByText("Chưa có trong danh sách.")).toBeTruthy();
  fireEvent.click(searchButton()!);
  expect(await screen.findByRole("option", { name: /^(?!Tìm)/ })).toBeTruthy();
  expect(screen.queryByText("Chưa có trong danh sách.")).toBeNull();
  expect(searchButton()).toBeNull();
});

test("quá 10 giây thì báo không tìm được và cho tìm lại", async () => {
  fetchMock.mockImplementationOnce(
    (_url, init) => new Promise<Response>((_, reject) => init?.signal?.addEventListener("abort", () => reject(new Error("aborted")))),
  );
  render(<ShotSuggester />);
  type("biển lạ");
  const button = await screen.findByRole("button", { name: "Tìm địa điểm" });
  vi.useFakeTimers();
  fireEvent.click(button);
  await act(() => vi.advanceTimersByTimeAsync(10_000));
  expect(screen.getByText(/Không tìm được địa điểm/)).toBeTruthy();
  expect(searchButton()).toBeTruthy();
  vi.useRealTimers();
});

const enter = () => fireEvent.keyDown(input(), { key: "Enter" });
const shotsShown = () => screen.queryByRole("heading", { level: 2 });

test("Enter khi đang gõ thì tìm địa điểm, Enter lần nữa lấy dòng đầu", async () => {
  render(<ShotSuggester />);
  type("Chợ Lạ");
  expect(enter()).toBe(false);
  expect(shotsShown()).toBeNull();
  await screen.findByRole("option", { name: /Chợ Bến Thành/ });
  enter();
  expect(shotsShown()?.textContent).toBe("Chợ Bến Thành");
});

test.each([
  ["không thấy gì", async () => Response.json([])],
  ["mất mạng", async () => Promise.reject(new TypeError("offline"))],
])("%s thì Enter lần nữa ra gợi ý theo chữ đã gõ", async (_case, reply) => {
  fetchMock.mockImplementationOnce(reply);
  render(<ShotSuggester />);
  type("biển lạ");
  enter();
  await screen.findByText(/Không (thấy|tìm được) địa điểm/);
  expect(enter()).toBe(true);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("dưới 3 ký tự thì Enter không tìm địa điểm", () => {
  render(<ShotSuggester />);
  type("hồ");
  expect(enter()).toBe(true);
  expect(fetchMock).not.toHaveBeenCalled();
});

test.each([
  ["bấm vào", () => fireEvent.click(screen.getByRole("option", { name: "Tìm “ben th” trên bản đồ" }))],
  [
    "phím mũi tên rồi Enter",
    () => {
      fireEvent.keyDown(input(), { key: "ArrowUp" });
      enter();
    },
  ],
])("dòng Tìm trên bản đồ: %s thì tìm thêm", async (_case, use) => {
  fetchMock.mockImplementationOnce(async () => Response.json([{ name: "Bến Thượng", category: "amenity", type: "cafe" }]));
  render(<ShotSuggester />);
  type("ben th");
  await screen.findByRole("option", { name: /Chợ Bến Thành/ });
  use();
  await screen.findByRole("option", { name: /Bến Thượng/ });
  const listed = screen.getAllByRole("option").map((option) => option.textContent);
  expect(listed).toHaveLength(2);
  expect(listed[0]).toContain("Chợ Bến Thành");
  expect(listed[1]).toContain("Bến Thượng");
});

test("kết quả bản đồ trùng gợi ý có sẵn thì không lặp", async () => {
  fetchMock.mockImplementationOnce(async () =>
    Response.json([{ name: "Chợ Bến Thành", category: "amenity", type: "marketplace", address: { city: "TP HCM", country: "Việt Nam" } }]),
  );
  render(<ShotSuggester />);
  type("ben th");
  await screen.findByRole("option", { name: /Chợ Bến Thành/ });
  enter();
  await vi.waitFor(() => expect(screen.queryByText("Đang tìm…")).toBeNull());
  expect(screen.getAllByRole("option")).toHaveLength(1);
});

test.each([
  ["không thấy gì", async () => Response.json([])],
  ["mất mạng", async () => Promise.reject(new TypeError("offline"))],
])("có gợi ý sẵn mà tìm %s: gợi ý còn nguyên, Enter ra cảnh theo chữ đã gõ", async (_case, reply) => {
  fetchMock.mockImplementationOnce(reply);
  render(<ShotSuggester />);
  type("ben th");
  await screen.findByRole("option", { name: /Chợ Bến Thành/ });
  enter();
  await screen.findByText(/Không (thấy|tìm được) địa điểm/);
  expect(screen.getByRole("option", { name: /Chợ Bến Thành/ })).toBeTruthy();
  expect(enter()).toBe(true);
  expect(shotsShown()).toBeNull();
});

function savePdf() {
  const printed: string[] = [];
  const print = vi.fn(() => printed.push(screen.getByTestId("print-sheet").textContent!));
  vi.stubGlobal("print", print);
  openOptions();
  fireEvent.click(screen.getByRole("button", { name: "Lưu PDF" }));
  expect(screen.getByText(/mở trang bằng Safari hoặc Chrome/)).toBeTruthy();
  closeOptions();
  return { print, sheet: screen.getByTestId("print-sheet"), printed };
}

test("lưu PDF in đủ 9 cảnh", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(screen.queryByTestId("print-sheet")).toBeNull();
  const { print, sheet, printed } = savePdf();
  expect(print).toHaveBeenCalledTimes(1);
  expect(within(sheet).getAllByRole("article", { hidden: true })).toHaveLength(9);
  expect(printed[0]).toContain("bãi biển");
  expect(printed[0]).toContain("Một mình");
  expect(within(sheet).queryAllByRole("button", { hidden: true })).toHaveLength(0);
  expect(within(sheet).queryAllByTestId("composition-overlay")).toHaveLength(0);
});

test("bản PDF theo chế độ người quay và đường bố cục đang bật", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  choose("Có người quay giúp");
  toggleGuides();
  const { sheet } = savePdf();
  expect(sheet.textContent).toContain("Có người quay giúp");
  expect(within(sheet).getAllByTestId("composition-overlay")).toHaveLength(9);
});

test("đổi địa điểm thì bỏ bản in cũ", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  savePdf();
  submit("chợ Bến Thành");
  expect(screen.queryByTestId("print-sheet")).toBeNull();
});

const titles = () => within(screen.getByRole("main")).getAllByRole("listitem").map((li) => li.textContent!.match(/^(\d)\./)![1]);

test("đỡ mất công đổi thứ tự danh sách, giữ số cảnh và nhớ lựa chọn", () => {
  render(<ShotSuggester />);
  submit("chợ");
  fireEvent.click(screen.getByLabelText("Đỡ mất công"));
  expect(titles()).toEqual(["1", "2", "5", "6", "3", "4", "9", "7", "8"]);
  expect(screen.getByRole("list", { name: "Kê máy hoặc có bạn trong khung" })).toBeTruthy();
  cleanup();
  render(<ShotSuggester />);
  submit("chợ");
  expect((screen.getByLabelText("Đỡ mất công") as HTMLInputElement).checked).toBe(true);
  fireEvent.click(screen.getByLabelText("Theo video"));
  expect(titles()).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);
});

test("chế độ quay và bản PDF đi theo thứ tự đỡ mất công", () => {
  render(<ShotSuggester />);
  submit("chợ");
  fireEvent.click(screen.getByLabelText("Đỡ mất công"));
  const { sheet } = savePdf();
  expect(within(sheet).getAllByRole("heading", { level: 2, hidden: true }).map((h) => h.textContent![0]).join("")).toBe("125634978");
  expect(sheet.textContent).toContain("Cầm tay: cận cảnh");
  expect(sheet.querySelectorAll("li")).toHaveLength(9);
  fireEvent.click(screen.getByRole("button", { name: "Bắt đầu quay" }));
  const dialog = screen.getByRole("dialog", { hidden: true });
  const at = () => within(dialog).getByRole("status", { hidden: true }).textContent;
  expect(at()).toBe("Cảnh 1 / 9");
  expect(dialog.textContent).toContain("3 cảnh cần chỗ kê máy");
  for (const next of ["2", "5", "6", "3"]) {
    fireEvent.click(within(dialog).getByRole("button", { name: "Bỏ qua", hidden: true }));
    expect(at()).toBe(`Cảnh ${next} / 9`);
  }
});
