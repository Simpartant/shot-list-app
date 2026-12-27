# Gợi ý góc quay theo địa điểm: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nhập địa điểm quay, nhận 5 gợi ý góc quay từ dữ liệu mẫu.

**Architecture:** Logic thuần trong `src/lib/shots/` (nhận loại địa điểm, dữ liệu mẫu), tách khỏi giao diện. Một client component giữ trạng thái form; `page.tsx` vẫn là server component.

**Tech Stack:** Next 16.5.3 (App Router), React 19.3.1, Tailwind 4, Vitest, Testing Library, jsdom.

**Spec:** `docs/superpowers/specs/2026-12-27-goi-y-goc-quay-design.md`

## Global Constraints

- Đọc hướng dẫn liên quan trong `node_modules/next/dist/docs/` trước khi viết code (`AGENTS.md`).
- Toàn bộ chữ bằng tiếng Việt; `lang="vi"`.
- Không gọi mạng để lấy gợi ý.
- Ô nhập tối đa 100 ký tự; mỗi lần trả đúng 5 gợi ý.
- Dùng tốt từ 360px; dùng được bằng bàn phím.
- Node máy phát triển là 22.13.1: dùng `jsdom@^26` (bản 31 đòi 22.22.2).
- Làm trên nhánh `feat/goi-y-goc-quay`, không commit thẳng `main`.

## Review Focus

- "thành phố Đà Lạt": không được coi là đường phố (test ở Task 1).
- Chữ có dấu dạng tổ hợp (NFD, hay gặp khi dán trên macOS/iOS): nhận như dạng thường (Task 1).
- "Biên Hòa" có dấu: không được thành bãi biển (Task 1). Gõ không dấu "bien hoa" vẫn ra bãi biển; chấp nhận, vì màn hình hiện loại đã nhận.
- Chuỗi 100 ký tự không có khoảng trắng: không làm trang cuộn ngang ở 360px (Task 3).
- Enter khi bộ gõ tiếng Việt đang ghép chữ: không gửi nửa chừng (kiểm tra tay, Task 3).

---

### Task 1: Trình chạy test và nhận loại địa điểm

**Files:**
- Create: `vitest.config.mts`, `src/lib/shots/detect.ts`, `src/lib/shots/detect.test.ts`
- Modify: `package.json`, `.github/workflows/ci.yml`

**Interfaces:**
- Produces: `type PlaceType = "cafe" | "beach" | "street" | "indoor" | "nature"`; `detectPlaceType(input: string): PlaceType | null`

- [ ] **Step 1:** Tạo nhánh, commit `PRODUCT.md`, spec và plan này.
- [ ] **Step 2:** `npm i -D vitest jsdom@^26 @testing-library/react @testing-library/dom`; thêm script `"test": "vitest run"`; config đặt alias `@` → `./src`, môi trường mặc định `node`.
- [ ] **Step 3:** Viết test:

```ts
import { expect, test } from "vitest";
import { detectPlaceType } from "./detect";

test.each([
  ["Quán cà phê", "cafe"],
  ["quan ca phe", "cafe"],
  ["quán cà phê ven biển", "cafe"],
  ["Bãi biển Mỹ Khê", "beach"],
  ["hẻm nhỏ ở quận 1", "street"],
  ["phòng khách căn hộ", "indoor"],
  ["rừng thông", "nature"],
  ["cà phê".normalize("NFD"), "cafe"],
  ["  CÔNG VIÊN,  Tao Đàn ", "nature"],
  ["Biên Hòa", null],
  ["thành phố Đà Lạt", null],
  ["Hồ Chí Minh", null],
  ["nhà hàng", null],
  ["", null],
])("%s → %s", (input, expected) => {
  expect(detectPlaceType(input)).toBe(expected);
});
```

- [ ] **Step 4:** `npm test` → FAIL (chưa có `detect`).
- [ ] **Step 5:** Viết `detectPlaceType`. Chuẩn hóa NFC, chữ thường, tách từ theo ký tự không phải chữ/số. Nếu cả chuỗi không có dấu thì so với từ khóa đã bỏ dấu (`đ` → `d`), ngược lại so đúng dấu. Khớp trọn cụm từ, lấy vị trí sớm nhất. Bỏ qua "phố" đứng sau "thành". Từ khóa:
  - cafe: cà phê, cafe, café, coffee
  - beach: biển, bãi biển, bờ biển
  - street: đường phố, phố, con đường, ngõ, hẻm, vỉa hè
  - indoor: trong nhà, ở nhà, phòng khách, phòng ngủ, nhà bếp, căn hộ, studio
  - nature: rừng, núi, ngọn đồi, đồi chè, công viên, thác, suối, bờ hồ, hồ nước, vườn
- [ ] **Step 6:** `npm test` → PASS. Thêm `- run: npm test` vào CI sau lint.
- [ ] **Step 7:** Commit `feat: nhận loại địa điểm`.

### Task 2: Dữ liệu mẫu

**Files:**
- Create: `src/lib/shots/suggestions.ts`, `src/lib/shots/suggestions.test.ts`

**Interfaces:**
- Consumes: `PlaceType`, `detectPlaceType`
- Produces:
  - `type Shot = { title: string; size: string; angle: string; composition: string }`
  - `type Suggestion = { placeType: PlaceType | null; placeLabel: string | null; shots: Shot[] }`
  - `suggestShots(location: string): Suggestion`

- [ ] **Step 1:** Viết test:

```ts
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
```

- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Viết `suggestShots` và sáu bộ, mỗi bộ 5 `Shot`. Nhãn: Quán cà phê, Bãi biển, Đường phố, Trong nhà, Thiên nhiên. Cỡ cảnh và góc máy dùng thống nhất thuật ngữ tiếng Việt (toàn cảnh, trung cảnh, cận cảnh, đặc tả; ngang tầm mắt, góc thấp, góc cao, từ trên xuống, qua vai).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: dữ liệu mẫu gợi ý góc quay`.

### Task 3: Giao diện

**Files:**
- Create: `src/app/shot-suggester.tsx`, `src/app/shot-suggester.test.tsx`, `DESIGN.md`
- Modify: `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`
- Delete: `public/{file,globe,next,vercel,window}.svg`

**Interfaces:**
- Consumes: `suggestShots(location: string): Suggestion`
- Produces: `export function ShotSuggester()`

- [ ] **Step 1:** Chọn hướng hình ảnh bằng `impeccable` (`reference/new-work.md`), hỏi người dùng khi quy trình đó yêu cầu.
- [ ] **Step 2:** Viết test (môi trường `jsdom` cho file này, `cleanup` sau mỗi test):

```tsx
// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ShotSuggester } from "./shot-suggester";

afterEach(cleanup);

function submit(value: string) {
  const input = screen.getByLabelText("Địa điểm quay");
  fireEvent.change(input, { target: { value } });
  fireEvent.submit(input.closest("form")!);
}

test("gửi địa điểm thì hiện 5 gợi ý và ghi chú dữ liệu mẫu", () => {
  render(<ShotSuggester />);
  submit("  bãi biển  ");
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
  expect(screen.getByText(/Dữ liệu mẫu/)).toBeTruthy();
});

test("để trống thì báo lỗi và giữ kết quả cũ", () => {
  render(<ShotSuggester />);
  submit("bãi biển");
  submit("   ");
  expect(screen.getByText("Nhập địa điểm quay")).toBeTruthy();
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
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
```

- [ ] **Step 3:** `npm test` → FAIL.
- [ ] **Step 4:** Viết `ShotSuggester` theo mục Luồng và Trạng thái của spec. Vùng kết quả `aria-live="polite"` luôn có trong DOM; lỗi gắn với ô nhập bằng `aria-describedby`; địa điểm hiển thị có `break-words`. Trang: tiêu đề "Gợi ý góc quay", mô tả "Nhập địa điểm, nhận 5 gợi ý góc quay."
- [ ] **Step 5:** `npm test && npm run lint && npx next typegen && npx tsc --noEmit && npm run build` → tất cả qua.
- [ ] **Step 6:** Chạy app, chụp màn hình 360px và 1280px; thử chuỗi 100 ký tự liền, bàn phím và gõ Telex rồi Enter.
- [ ] **Step 7:** Commit `feat: màn hình gợi ý góc quay`.

### Task 4: Review

- [ ] **Step 1:** Một reviewer độc lập soát cả nhánh theo spec; sửa các lỗi thật.
- [ ] **Step 2:** Push nhánh, mở PR, đợi CI xanh.
- [ ] **Step 3:** Chuyển thẻ sang **Review**. Người dùng duyệt và merge; sau đó chuyển thẻ sang **Done**.
