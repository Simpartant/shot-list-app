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
  expect(status.textContent).toBe("Có 5 gợi ý cho bãi biển");
  expect(status.querySelector("li")).toBeNull();
});
