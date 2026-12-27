# Tách chùa, đền và nhà thờ

Ngày: 2026-12-27. Trạng thái: đã duyệt.

## Vấn đề

Chùa, đền và nhà thờ đang chung một loại "Đền chùa, nhà thờ". Không chỉ nhãn gây khó chịu: chọn một nhà thờ thì app gợi ý "Thắp nén hương", "Khói hương hoặc ánh nến", "Chắp tay".

## Mục tiêu

Hai loại riêng, mỗi loại có nhãn, câu chuyện, 9 cảnh và hình vẽ của mình.

| Loại | Nhãn | Câu chuyện | Cảnh |
|---|---|---|---|
| `temple` | Chùa, đền | Một lần viếng | giữ nguyên 9 cảnh đang có |
| `church` (mới) | Nhà thờ | Một lần ghé nhà thờ | 9 cảnh mới |

## 9 cảnh của nhà thờ

Dùng được cho cả nhà thờ Công giáo và Tin Lành, nên không có cảnh nào cần tượng, nến hay nghi thức.

| Nhóm | Tên cảnh | Quay gì | Bố cục |
|---|---|---|---|
| Mở đầu | Mặt tiền và tháp chuông | Mặt tiền đối xứng, ngước từ thấp | giữa |
| Mở đầu | Sân nhà thờ | Sân, hàng cây và mái, chúc nhẹ từ bậc cao | một phần ba |
| Toàn | Đứng trước cửa chính | Một người nhỏ trước cánh cửa lớn | giữa |
| Toàn | Bước qua cổng | Bạn đi qua cổng vào sân | khung trong khung |
| Trung | Đi dọc hông nhà thờ | Bạn đi cạnh dãy cửa sổ lặp lại | đường dẫn |
| Trung | Ngồi ghế đá ngước nhìn | Bạn ngồi trong sân, nhìn lên tháp | một phần ba |
| Cận | Cửa sổ kính màu | Ô kính phủ kín hình | phủ kín |
| Cận | Hoa văn trên cửa | Chi tiết tay nắm hoặc mảng chạm trên cửa gỗ | nhiều lớp |
| Đặc biệt | Thánh giá giữa trời | Đỉnh tháp nhỏ trên khoảng trời trống | khoảng trống |

Câu hướng dẫn nhắc: nơi được phép quay, không quay trong giờ lễ, ăn mặc kín đáo, chỉ quay chính mình. Bốn cảnh có người có thêm câu cho chế độ có người quay giúp.

## Cách phân loại

Áp dụng từ trên xuống, dừng ở dòng khớp đầu tiên:

| Dấu hiệu | Loại |
|---|---|
| Tên bắt đầu bằng "Nhà thờ họ", "Nhà thờ tổ", "Từ đường" | Chùa, đền |
| Tên bắt đầu bằng "Nhà thờ giáo…", "Nhà thờ Tin Lành", "Giáo xứ", "Giáo họ" | Nhà thờ |
| OpenStreetMap ghi đạo Kitô | Nhà thờ |
| OpenStreetMap ghi Phật giáo, tín ngưỡng dân gian, đạo giáo, Nho giáo | Chùa, đền |
| OpenStreetMap ghi đạo khác (Cao Đài, Hồi giáo, Ấn giáo…) | Công trình |
| Không ghi đạo: đoán theo chữ đầu của tên ("Đền thánh" là nhà thờ, trừ "Đền Thánh Trần", "Đền Thánh Mẫu") | Nhà thờ hoặc Chùa, đền |
| Không đoán được | Công trình |

Ước tính trong danh sách hiện tại: khoảng 4.400 chùa và đền, 1.300 nhà thờ, 600 nơi chuyển sang "Công trình".

Lý do xếp Cao Đài, Hồi giáo, Ấn giáo vào "Công trình": cả hai bộ cảnh đều không hợp, còn cảnh công trình thì trung tính.

## Áp dụng ở đâu

- **Danh sách có sẵn:** `scripts/build-places.mjs` phân loại theo bảng trên rồi tạo lại `places.json`.
- **Tìm trên bản đồ:** hỏi Nominatim thêm thông tin đạo (`extratags=1`) và phân loại theo cùng bảng. Số lần gọi không đổi.
- **Gõ chữ rồi bấm gợi ý:** "nhà thờ", "giáo xứ", "đền thánh" ra Nhà thờ; "chùa", "đền", "nhà thờ họ", "nhà thờ tổ" ra Chùa, đền.

## Xong khi

- Chọn hoặc gõ "Nhà thờ Đức Bà" ra 9 cảnh nhà thờ, không có cảnh nào nhắc hương hay nến.
- Chọn hoặc gõ tên một ngôi chùa ra đúng 9 cảnh như hiện nay.
- 9 cảnh nhà thờ có 9 hình vẽ và đường bố cục khớp với hình, soát ở cỡ lớn.
- Không tràn ngang ở màn 320px. Test, lint, kiểm tra kiểu, build và CI đều qua.
- Kiểm lại trên trang thật.

## Không làm trong đợt này

Bộ cảnh riêng cho thánh thất Cao Đài, thánh đường Hồi giáo, đền Ấn giáo; cảnh quay trong lòng nhà thờ; thêm thư viện.
