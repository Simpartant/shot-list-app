---
name: Gợi ý góc quay
description: Trang storyboard cho creator, khung hình nhìn trước, chữ sau.
colors:
  pencil: "#1b4fb8"
  ink: "#10213f"
  muted: "#4a5a78"
  wash: "#eaf1fd"
  paper: "#ffffff"
  danger: "#a61b1b"
typography:
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
  title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.556
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.429
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  header-band:
    backgroundColor: "{colors.pencil}"
    textColor: "{colors.paper}"
    padding: "32px 16px 24px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 12px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "#000000"
  notice:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  shot-frame:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.pencil}"
    rounded: "{rounded.sm}"
    width: "100%"
---

# Design System: Gợi ý góc quay

## Overview
**Creative North Star: "Sổ storyboard"**

Kết quả đọc như một trang storyboard: nhìn khung hình trước, đọc chữ sau. Giấy trắng, xanh bút chì cho dải đầu trang và đường khung, mực xanh đậm cho chữ. Giao diện phục vụ thao tác trên điện thoại, bằng tiếng Việt. Từ chối lưới thẻ có icon.

**Key Characteristics:**
- Hình minh họa phẳng 16:9, vẽ đúng thứ cần quay cho từng gợi ý.
- Phẳng, không đổ bóng.
- Một họ chữ, chỉ chế độ sáng.

## Colors
Một sắc xanh ở hai độ đậm trên giấy trắng.
### Primary
- **Xanh bút chì** (pencil): dải đầu trang, đường và hình trong khung, viền thông báo.
### Neutral
- **Mực** (ink): chữ chính, nút bấm, vai tiền cảnh trong khung "Qua vai", nền vùng bôi chọn.
- **Mực nhạt** (muted): nhãn trường, ghi chú, chữ gợi ý trong ô nhập.
- **Nền wash** (wash): nền khung hình và thông báo.
- **Giấy** (paper): nền trang, ô nhập, chữ trên nền đậm.
### Tertiary
- **Đỏ lỗi** (danger): chỉ cho chữ báo lỗi, luôn đặt trên nền trắng.
### Named Rules
**The Pencil Draws Rule.** Xanh bút chì dùng để vẽ khung và phủ đầu trang; hành động bấm dùng mực.

## Typography
**Font:** Be Vietnam Pro (400, 500, 600, 700; subset latin và vietnamese), dự phòng system-ui. Một họ chữ cho mọi vai.
### Hierarchy
- **Headline** (700, 1.5rem, từ 640px là 1.875rem/1.2, cân dòng): tiêu đề trang.
- **Title** (700, 1.125rem): tên địa điểm. Tên mỗi cảnh dùng 700 ở cỡ body.
- **Body** (400, 1rem): nội dung và ô nhập; 500 cho loại nhận ra và thông báo, 600 cho chữ nút.
- **Label** (500, 0.875rem): nhãn ô nhập và giá trị thông số. Nhãn thông số và ghi chú dùng 400 màu muted.

## Layout
Một cột, khung nội dung tối đa 1024px, lề ngang 16px. Form tối đa 672px; ô và nút xếp dọc, từ 640px thành hàng ngang. Lưới kết quả 1 cột, 2 cột từ 640px, 3 cột từ 1024px; khoảng cách cột 24px, hàng 32px. Thông số mỗi cảnh là lưới hai cột nhãn và giá trị (gap 4px 12px).

## Elevation & Depth
Không có bóng. Phân lớp bằng khối màu (dải xanh, nền wash) và viền 2px.

## Shapes
Bo nhẹ: 4px cho khung hình và ô báo lỗi, 6px cho ô nhập, nút, thông báo. Viền 2px màu pencil cho khung hình và thông báo. Trong hình minh họa, người và vật là hình khối đặc.

## Components
### Buttons
Khối mực đặc, cao 48px, chữ 600. Hover chuyển đen. Focus: viền trắng 3px cách 2px (trên dải xanh). Chưa có trạng thái disabled hay loading.
### Inputs
Nền trắng trên dải xanh, cao 48px, cỡ chữ 1rem, không viền, focus như nút. Lỗi: ô chữ đỏ 600, nền trắng, đặt ngay dưới ô nhập, kèm `aria-invalid` và `role="alert"`.
### Header band
Dải xanh tràn ngang chứa tiêu đề và form.
### Notice
Nền wash, viền pencil 2px, chữ 500. Dùng khi kết quả là gợi ý chung.
### Shot frame (Signature)
SVG 320×180, `aria-hidden`, mỗi gợi ý một hình (`shot-frame.tsx`). Hình khối phẳng, không viền nét, dùng bảng màu minh họa riêng (trời, biển, cát, gỗ, lá...) chỉ bên trong khung. Nhãn "Cảnh n" và số giây nằm ở hai góc trên, nền mực. Thông tin luôn được lặp lại bằng chữ bên dưới.
### Shot entry
Khung, tên cảnh, "Quay gì", "Cách quay", rồi một dòng nhỏ cỡ cảnh · góc máy · bố cục. Không bọc thẻ ngoài. Cuối mỗi cảnh là ô "Đã quay" (cao tối thiểu 44px, viền pencil; đã chọn thì nền mực, chữ trắng).

## Do's and Don'ts
### Do:
- **Do** đặt khung hình trước chữ cho mỗi cảnh.
- **Do** hiện sẵn cỡ cảnh, góc máy, không giấu sau thao tác bấm.
- **Do** ghi rõ "Dữ liệu mẫu" và thông báo khi là gợi ý chung.
- **Do** viết toàn bộ giao diện bằng tiếng Việt.

### Don't:
- **Don't** dùng lưới thẻ có icon.
- **Don't** đổ bóng để tạo chiều sâu.
- **Don't** để khung hình là nguồn thông tin duy nhất.

## Bố cục

Mỗi cảnh có nút chữ "Bố cục: tên" (pencil, gạch chân, cao tối thiểu 44px), mở tại chỗ khối nền wash gồm sơ đồ 96×54, định nghĩa và cách làm. Lưới một phần ba là hai lớp nét (trắng dưới, mực trên) để thấy được trên mọi nền.
