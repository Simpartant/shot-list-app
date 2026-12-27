import { expect, test } from "vitest";
import { detectPlaceType } from "./detect";

test.each([
  ["Quán cà phê", "cafe"],
  ["quan ca phe", "cafe"],
  ["quán cà phê ven biển", "cafe"],
  ["Bãi biển Mỹ Khê", "beach"],
  ["bien hoa", "beach"],
  ["hẻm nhỏ ở quận 1", "street"],
  ["thành phố, con đường ven sông", "street"],
  ["phòng khách căn hộ", "indoor"],
  ["rừng thông", "nature"],
  ["cà phê".normalize("NFD"), "cafe"],
  ["  CÔNG VIÊN,  Tao Đàn ", "nature"],
  ["quan ca phe ở Đà Lạt", "cafe"],
  ["bai bien Mỹ Khê", "beach"],
  ["resort o Nha Trang", null],
  ["chợ ở Nhà Bè", "market"],
  ["Chợ Bến Thành", "market"],
  ["quà cho bé", null],
  ["qua cho be", null],
  ["chùa Linh Ứng", "temple"],
  ["chua cay", null],
  ["nhà thờ Đức Bà", "temple"],
  ["bờ hồ", "lake"],
  ["bảo tàng", "landmark"],
  ["Đồng Tháp", null],
  ["Biên Hòa", null],
  ["thành phố Đà Lạt", null],
  ["thanh pho da lat", null],
  ["Hồ Chí Minh", null],
  ["nhà hàng", null],
  ["", null],
])("%s → %s", (input, expected) => {
  expect(detectPlaceType(input)).toBe(expected);
});
