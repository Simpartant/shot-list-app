import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ShotSuggester } from "./shot-suggester";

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
const searchButton = () => screen.getByRole("button", { name: "Tìm địa điểm" }) as HTMLButtonElement;
const findPlace = (value: string) => {
  type(value);
  fireEvent.click(searchButton());
};

test("chọn địa điểm bằng bàn phím thì có gợi ý đúng loại và ảnh", async () => {
  render(<ShotSuggester />);
  findPlace("Chợ Bến");
  await screen.findByRole("option");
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

test("đổi loại và lọc theo chủ thể", () => {
  render(<ShotSuggester />);
  submit("sân bay");
  chooseType("market");
  expect(screen.getByText(/Rổ cà chua đầy màu/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Cận" }));
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(screen.getByRole("status").textContent).toBe("Có 2 gợi ý cho sân bay");
});

test("mất mạng thì báo, vẫn gửi tay được", async () => {
  fetchMock.mockRejectedValueOnce(new TypeError("offline"));
  render(<ShotSuggester />);
  findPlace("bãi biển");
  expect(await screen.findByText(/Không tìm được địa điểm/)).toBeTruthy();
  fireEvent.submit(input().closest("form")!);
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
});

test("gửi lại địa điểm vừa chọn thì giữ loại, ảnh và chỉ tìm ảnh theo tên", async () => {
  render(<ShotSuggester />);
  findPlace("Chợ Bến");
  fireEvent.click(await screen.findByRole("option"));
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
  findPlace("bãi biển");
  await screen.findByText(/Không tìm được địa điểm/);
  fireEvent.blur(input());
  expect(screen.getByText(/Không tìm được địa điểm/)).toBeTruthy();
});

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
  const button = screen.getAllByRole("button", { name: /^Bố cục:/ })[0];
  expect(button.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("Cách làm trên điện thoại")).toBeTruthy();
  fireEvent.click(button);
  expect(screen.queryByText("Cách làm trên điện thoại")).toBeNull();
});

test("công tắc đường bố cục phủ mọi hình rồi gỡ đi", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  const toggle = screen.getByRole("button", { name: "Đường bố cục trên mọi hình" });
  expect(screen.queryAllByTestId("composition-overlay")).toHaveLength(0);
  fireEvent.click(toggle);
  expect(screen.getAllByTestId("composition-overlay")).toHaveLength(10);
  const drawn = screen.getAllByTestId("composition-overlay").map((overlay) => overlay.getAttribute("data-layout"));
  expect(new Set(drawn).size).toBeGreaterThanOrEqual(4);
  expect(screen.queryByText("Gần")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 8: Sóng tràn lên/ }));
  expect(screen.getAllByText("Gần")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Đường bố cục trên mọi hình" }));
  expect(screen.queryAllByTestId("composition-overlay")).toHaveLength(0);
});

const heading = () => screen.getByRole("heading", { level: 3, name: /^\d\./ }).textContent;

test("đánh dấu cảnh đang xem không làm nhảy sang cảnh khác", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(heading()).toMatch(/^1\./);
  fireEvent.click(screen.getByRole("button", { name: "Đánh dấu đã quay" }));
  expect(heading()).toMatch(/^1\./);
  expect(shotBox(1).checked).toBe(true);
});

test("mở lại thì chọn cảnh chưa quay đầu tiên; bấm đoạn trên thanh thì đổi cảnh", () => {
  localStorage.setItem("shot-done:bãi biển", JSON.stringify(["beach-1"]));
  render(<ShotSuggester />);
  submit("bãi biển");
  expect(heading()).toMatch(/^2\./);
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 7:/ }));
  expect(heading()).toMatch(/^7\./);
});

test("lọc thì chọn cảnh đầu nhóm; bấm đoạn ngoài nhóm thì bỏ lọc", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  fireEvent.click(screen.getByRole("button", { name: "Cận" }));
  expect(heading()).toMatch(/^7\./);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 1:/ }));
  expect(screen.getAllByRole("listitem")).toHaveLength(9);
  expect(heading()).toMatch(/^1\./);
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
  fireEvent.click(screen.getByRole("button", { name: /^1\. / }));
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
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 3:/ }));
  expect(screen.getByText(/bấm quay rồi đi ra và bước vào/)).toBeTruthy();
  expect(screen.getByText("Cần chỗ kê máy")).toBeTruthy();
  fireEvent.click(screen.getByRole("radio", { name: "Có người quay giúp" }));
  expect(screen.getByText(/Người quay đứng trong quán/)).toBeTruthy();
  expect(screen.queryByText("Cần chỗ kê máy")).toBeNull();
  first.unmount();
  render(<ShotSuggester />);
  submit("quán cà phê");
  expect((screen.getByRole("radio", { name: "Có người quay giúp" }) as HTMLInputElement).checked).toBe(true);
});

test("cảnh trước và cảnh sau nói cùng một cách chuyển", () => {
  render(<ShotSuggester />);
  submit("quán cà phê");
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 3:/ }));
  expect(screen.getByText(/Sang cảnh 4: Cắt theo hành động/)).toBeTruthy();
  expect(screen.getByText(/^Cuối cảnh: bắt đầu một động tác/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /^Cảnh 4:/ }));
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

test("dòng Đang tìm không biến mất khi rời ô nhập, và nút tìm bị khóa", () => {
  fetchMock.mockImplementationOnce(() => new Promise<Response>(() => {}));
  render(<ShotSuggester />);
  findPlace("bãi biển");
  fireEvent.blur(input());
  expect(screen.getByText("Đang tìm…")).toBeTruthy();
  expect(searchButton().disabled).toBe(true);
});

test("gõ mà không bấm nút thì không gọi ra ngoài", async () => {
  vi.useFakeTimers();
  render(<ShotSuggester />);
  type("Chợ Bến Thành");
  await vi.advanceTimersByTimeAsync(2000);
  expect(fetchMock).not.toHaveBeenCalled();
  vi.useRealTimers();
});

test("ít hơn 3 ký tự thì nhắc, không gọi", () => {
  render(<ShotSuggester />);
  findPlace("ab");
  expect(screen.getByText("Gõ ít nhất 3 ký tự để tìm địa điểm.")).toBeTruthy();
  expect(fetchMock).not.toHaveBeenCalled();
});

test("sửa chữ thì danh sách cũ ẩn đi", async () => {
  render(<ShotSuggester />);
  findPlace("Chợ Bến");
  await screen.findByRole("option");
  type("Chợ Bến T");
  expect(screen.queryByRole("option")).toBeNull();
});

test("quá 10 giây thì báo không tìm được", async () => {
  vi.useFakeTimers();
  fetchMock.mockImplementationOnce(
    (_url: string, init?: RequestInit) =>
      new Promise<Response>((_, reject) => init?.signal?.addEventListener("abort", () => reject(new Error("aborted")))),
  );
  render(<ShotSuggester />);
  findPlace("bãi biển");
  await act(() => vi.advanceTimersByTimeAsync(10_000));
  expect(screen.getByText(/Không tìm được địa điểm/)).toBeTruthy();
  expect(searchButton().disabled).toBe(false);
  vi.useRealTimers();
});
