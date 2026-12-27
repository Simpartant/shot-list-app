---
name: Gợi ý góc quay
description: Câu chuyện 9 cảnh đọc như một chương trình chiếu, thấy cả thời lượng trước rồi từng cảnh.
colors:
  plum: "#35124d"
  ink: "#1d0f2b"
  muted: "#655574"
  ground: "#f6f3f9"
  paper: "#ffffff"
  screen: "#14081f"
  gold: "#ffc53d"
  danger: "#a61b1b"
  intro: "#ffc53d"
  wide: "#ff8a5c"
  medium: "#f27bb5"
  close: "#8fd3c8"
  special: "#b9a7ff"
typography:
  headline:
    fontFamily: "Bricolage Grotesque, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.333
  title:
    fontFamily: "Bricolage Grotesque, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.4
  lead:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.556
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.429
  meta:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  caption:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.333
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "32px"
  3xl: "40px"
components:
  header:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.paper}"
    padding: "16px 0 20px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "48px"
    padding: "0 12px"
  type-select:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "48px"
    padding: "0 8px"
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "48px"
    padding: "0 20px"
  button-outline:
    textColor: "{colors.plum}"
    rounded: "{rounded.lg}"
    height: "48px"
    padding: "0 20px"
  story-segment:
    backgroundColor: "{colors.intro}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "44px"
  filter-chip:
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    height: "32px"
    padding: "0 12px"
  filter-chip-pressed:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  shot-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "8px"
  screen-frame:
    backgroundColor: "{colors.screen}"
    rounded: "{rounded.xl}"
    padding: "8px"
  notice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
---

# Design System: Gợi ý góc quay

## Overview
**Creative North Star: "Chương trình liên hoan phim"**

Câu chuyện 9 cảnh đọc như một chương trình chiếu: thấy cả thời lượng trước, rồi từng cảnh. Đầu trang tím đậm mang ô tìm, tên câu chuyện và thanh 9 đoạn; bên dưới là nền sáng ngả tím với danh sách cảnh và một hình lớn trong khung tối như màn chiếu. Vàng dành cho hành động chính, năm màu dành cho năm nhóm cảnh.

Giao diện dùng cả trên điện thoại khi đi quay lẫn trên máy tính khi chuẩn bị, hoàn toàn bằng tiếng Việt. Từ chối chồng thẻ dài và hàng nút.

**Key Characteristics:**
- Thanh câu chuyện: mỗi đoạn là một cảnh, rộng theo số giây.
- Danh sách gọn kèm một phần chi tiết; luôn có một cảnh đang chọn.
- Hình minh họa phẳng 16:9, vẽ đúng thứ cần quay cho từng gợi ý (90 hình).
- Phẳng, không đổ bóng, không thêm chuyển động, chỉ chế độ sáng.

## Colors
Tím đậm làm nền sân khấu, vàng làm đèn hiệu, năm màu tươi chỉ để phân nhóm cảnh.

### Primary
- **Tím màn nhung** (plum): đầu trang, viền cảnh đang chọn, viền thông báo và khối giải thích bố cục, chữ liên kết "Bố cục", công tắc và ô đánh dấu khi bật, vùng bôi chọn.

### Secondary
- **Vàng liên hoan** (gold): nút gửi, nút "Đánh dấu đã quay", dòng tiến độ và tổng thời lượng trên nền tím.

### Tertiary
Năm nhóm cảnh, chỉ dùng ở thanh câu chuyện và chấm trên nút lọc:
- **Vàng mở màn** (intro): giới thiệu, cùng giá trị với vàng liên hoan.
- **Cam toàn cảnh** (wide): toàn.
- **Hồng trung cảnh** (medium): trung.
- **Ngọc cận cảnh** (close): cận.
- **Tím oải hương** (special): đặc biệt.

### Neutral
- **Mực tím** (ink): chữ chính, chữ trên vàng và trên màu nhóm, viền trong của đoạn đang chọn.
- **Mực nhạt** (muted): chữ phụ, nhãn "Quay gì" và "Cách quay", ghi chú, công tắc khi tắt.
- **Nền sương** (ground): nền trang dưới đầu trang, dòng gợi ý địa điểm đang trỏ.
- **Giấy** (paper): dòng cảnh, ô tìm, thông báo, chữ trên nền tím.
- **Phòng chiếu** (screen): khung quanh hình lớn.
- **Đỏ lỗi** (danger): chỉ cho chữ báo lỗi, luôn đặt trên nền trắng.

Trên nền tím, chữ phụ và đường viền dùng trắng ở độ trong suốt (80% cho chữ, 50% cho viền).

### Named Rules
**The Gold Means Do Rule.** Nền vàng đặc trên nút là hành động chính; vàng ngoài nút chỉ là tiến độ hoặc nhóm giới thiệu.

**The Color Plus Label Rule.** Màu nhóm luôn đi kèm số cảnh hoặc tên nhóm; không bao giờ là tín hiệu duy nhất.

## Typography
**Display Font:** Bricolage Grotesque (600, 800 được nạp, giao diện dùng 800; subset latin và vietnamese).
**Body Font:** Be Vietnam Pro (400, 500, 600, 700; subset latin và vietnamese), dự phòng system-ui.

Chữ tiêu đề đậm và có cá tính như bìa chương trình; chữ thân rõ dấu tiếng Việt.

### Hierarchy
- **Headline** (800, 1.5rem, cân dòng): tên câu chuyện và tên cảnh trong phần chi tiết.
- **Title** (800, 1.25rem): tên app, tiêu đề "Ảnh tham khảo địa điểm". Tên app ẩn dưới 640px khi đã có kết quả.
- **Lead** (400, 1.125rem): nội dung "Quay gì".
- **Body** (400, 1rem): "Cách quay" và ô nhập; 500 cho thông báo, 600 cho tên cảnh trong danh sách và chữ nút.
- **Label** (600, 0.875rem): nhãn "Quay gì", "Cách quay", nút "Bố cục". Ghi chú cùng cỡ dùng 400.
- **Meta** (400, 13px, mực 80%): cỡ cảnh · góc máy · giây trong dòng danh sách.
- **Caption** (400, 0.75rem): nguồn dữ liệu, ghi công ảnh, chữ "Đã quay" dưới ô đánh dấu.

### Named Rules
**The Display Sparingly Rule.** Bricolage chỉ dành cho tên app, tên câu chuyện, tên cảnh và tiêu đề mục.

## Layout
Khung nội dung tối đa 1280px, lề ngang 16px. Đầu trang tràn ngang, đệm trên 16px, dưới 20px.

Dưới 1024px: một cột, form xếp dọc, chi tiết mở ngay trong dòng cảnh đang chọn và hình nhỏ của dòng đó ẩn đi. Từ 1024px: form thành một hàng (ô tìm tối đa 576px); danh sách 420px bên trái, chi tiết bên phải, cách nhau 32px, chi tiết dính cách mép trên 16px và tự cuộn khi cao hơn màn hình. Màn thấp thì hình lớn thu lại để tên và thông số còn trong khung nhìn. Mỗi phần chi tiết chỉ có một bản trong DOM.

Dòng cảnh cách nhau 8px. Thanh 9 đoạn hở 2px, mỗi đoạn rộng tối thiểu 24px. Ảnh tham khảo là lưới 2 cột, 4 cột từ 1024px, cách 12px, đặt sau danh sách 40px.

## Elevation & Depth
Không có bóng. Phân lớp bằng khối màu (đầu trang tím, nền sương, thẻ trắng, khung tối) và viền. Cảnh đang chọn có viền tím 2px; đoạn đang chọn trên thanh có viền mực 3px phía trong.

## Shapes
Bo theo bậc: 4px cho đoạn thanh câu chuyện, hình trong khung tối, khối báo lỗi; 6px cho hình nhỏ; 8px cho ô nhập, ô chọn, nút, thông báo, ảnh tham khảo; 12px cho dòng cảnh và khung tối; tròn hẳn cho nút lọc và công tắc. Viền 2px tím cho thông báo, danh sách gợi ý địa điểm và khối giải thích bố cục. Trong hình minh họa, người và vật là hình khối đặc.

## Components
### Buttons
- **Chính:** vàng, chữ mực 600, cao 48px, bo 8px. Dưới 1024px nút gửi giãn theo hàng.
- **Đã đánh dấu:** cùng nút chuyển sang viền tím 2px, chữ tím, ghi "Bỏ dấu đã quay".
- **Focus:** viền 3px cách 2px, trắng trên nền tím, tím trên nền sáng.
- Chưa có kiểu hover, disabled hay loading riêng.

### Inputs
Ô tìm nền trắng cao 48px, không viền. Danh sách gợi ý thả dưới, viền tím, mỗi mục tên (500) và dòng loại · khu vực (muted). Ô "Loại địa điểm" là `select` gốc, nền tím, viền trắng 50%, chỉ hiện khi đã có kết quả. Lỗi: chữ đỏ 600 trên khối trắng ngay dưới ô, kèm `aria-invalid` và `role="alert"`.

### Thanh câu chuyện (Signature)
Chín nút, `flex-grow` bằng số giây, cao 44px, nền màu nhóm, số cảnh ở giữa. Cảnh đã quay thêm dấu kiểm nét SVG dưới số, không làm mờ màu.

### Nút lọc nhóm
Viên tròn cao tối thiểu 32px, viền trắng 50%, chấm vuông màu nhóm. Đang lọc: nền trắng, chữ mực 600, thêm dấu đóng; bấm lại để bỏ lọc.

### Dòng cảnh
Thẻ trắng đệm 8px: hình nhỏ rộng 96px (104px từ 640px), số và tên, dòng meta, ô "Đã quay" (vùng bấm tối thiểu 56×44px, ô 24px, màu tím). Bấm dòng thì chọn, bấm ô thì chỉ đánh dấu.

### Chi tiết cảnh
Hình lớn trong khung tối, tên, thông số, "Quay gì", "Cách quay", bố cục, rồi nút đánh dấu và công tắc "Đường bố cục trên mọi hình" (rãnh 40×24px, muted khi tắt, tím khi bật). Dưới 1024px tên và thông số chỉ còn cho trình đọc màn hình vì dòng cảnh đã hiện.

### Shot frame (Signature)
SVG 320×180, `aria-hidden`, mỗi gợi ý một hình (`shot-frame.tsx`). Hình khối phẳng, không viền nét, dùng bảng màu minh họa riêng (trời, biển, cát, gỗ, lá...) chỉ bên trong khung; bảng màu này không theo token giao diện. Thông tin luôn được lặp lại bằng chữ.

### Thông báo
Trắng, viền tím 2px, chữ 500. Dùng khi chưa nhận ra loại địa điểm. Dòng "Dữ liệu mẫu" là chữ muted 0.875rem ngay dưới.

## Do's and Don'ts
### Do:
- **Do** cho thấy cả thời lượng câu chuyện trước, rồi mới tới từng cảnh.
- **Do** đặt khung hình trước chữ cho mỗi cảnh.
- **Do** hiện sẵn cỡ cảnh, góc máy, không giấu sau thao tác bấm.
- **Do** ghi rõ "Dữ liệu mẫu" và thông báo khi là gợi ý chung.
- **Do** viết toàn bộ giao diện bằng tiếng Việt.
- **Do** giữ viền focus nhìn thấy được trên cả nền tím lẫn nền sáng.

### Don't:
- **Don't** chồng thẻ cảnh dài hay bày hàng nút.
- **Don't** dùng lưới thẻ có icon.
- **Don't** đổ bóng để tạo chiều sâu.
- **Don't** để khung hình là nguồn thông tin duy nhất.
- **Don't** phân biệt nhóm cảnh chỉ bằng màu.

## Bố cục

Mỗi cảnh có nút chữ "Bố cục: tên" (tím, 600, gạch chân, cao tối thiểu 44px), dưới là một dòng ghi chú muted. Nút mở tại chỗ một khối trắng viền tím 2px gồm sơ đồ 16:9 rộng 128px (nét và chấm màu mực), định nghĩa và "Cách làm trên điện thoại"; đổi cảnh thì đóng lại. Đường bố cục trên hình theo đúng bố cục của cảnh, là hai lớp nét (trắng dưới, mực đậm trên) để thấy được trên mọi nền; vùng để trống và các lớp gần, giữa, xa là khung nét đứt có nhãn chữ.

## Chế độ quay

Hộp thoại kín toàn màn hình, nền ground, một cột tối đa 768px: thanh trên (Đóng, "Cảnh n / 9", 9 vạch tiến độ: plum là đã quay, gold là đang xem), vùng cuộn (khung chiếu, tên, thông số, "Cách quay" đứng trước "Quay gì", chuyển cảnh, bố cục, lưới), đáy cố định với một nút gold cao 56px và hai nút chữ "Cảnh trước", "Bỏ qua". Màn thấp hơn 640px thì khung chiếu thu nhỏ. Không chuyển động.

## Người quay và chuyển cảnh

Công tắc "Một mình / Có người quay giúp" là hai radio trên nền plum, mục đang chọn nền trắng. Nhãn "Cần chỗ kê máy" dùng nền gold. Khối "Chuyển cảnh" viền plum 2px: "Đầu cảnh", "Cuối cảnh", rồi dòng muted nêu kiểu chuyển sang cảnh kế.
