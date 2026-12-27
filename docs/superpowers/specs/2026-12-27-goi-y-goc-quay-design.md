# Gợi ý góc quay theo địa điểm (bản đầu)

Trạng thái: đã duyệt ngày 2026-12-27

## Người dùng và mục tiêu

Creator làm video, đang chuẩn bị cho buổi quay. Họ nhập địa điểm và nhận 5 ý tưởng góc quay đủ cụ thể để mang đi quay.

Xong là khi: nhập một địa điểm, bấm gửi, đọc được 5 gợi ý, mỗi gợi ý có cỡ cảnh, góc máy và bố cục.

## Luồng

Một màn hình tại `/`, thay trang mặc định của `create-next-app`. Toàn bộ chữ bằng tiếng Việt, kể cả `lang="vi"`, tiêu đề và mô tả trang.

1. Một ô nhập địa điểm (tối đa 100 ký tự) và một nút gửi. Enter cũng gửi.
2. Kết quả hiện ngay bên dưới, kèm địa điểm đã nhập, loại địa điểm app nhận ra và ghi chú "Dữ liệu mẫu".
3. Gửi địa điểm khác thì thay kết quả cũ.

## Mỗi gợi ý

| Trường | Ví dụ |
| --- | --- |
| Tên ngắn | Mở cảnh qua cửa kính |
| Cỡ cảnh | Toàn cảnh |
| Góc máy | Ngang tầm mắt |
| Bố cục | Khung trong khung: đặt chủ thể giữa khung cửa |

## Dữ liệu mẫu

- Năm loại: quán cà phê, bãi biển, đường phố, trong nhà, thiên nhiên. Thêm một bộ chung.
- Mỗi bộ đúng 5 gợi ý. Trong một bộ, không có hai gợi ý trùng cả cỡ cảnh lẫn góc máy.
- Dữ liệu nằm sẵn trong app, không gọi mạng.

## Nhận loại địa điểm

- So từ khóa nguyên từ, không phân biệt hoa thường.
- Người dùng gõ không dấu ("quan ca phe") vẫn khớp. Gõ có dấu thì so đúng dấu ("biên" không khớp "biển").
- Khớp nhiều loại thì lấy từ khóa xuất hiện sớm nhất ("quán cà phê ven biển" là quán cà phê).
- Không khớp thì dùng bộ chung và nói rõ: chưa nhận ra loại địa điểm, đây là gợi ý chung.

## Trạng thái và lỗi

- Chưa gửi: chỉ có ô nhập và một dòng ví dụ.
- Để trống hoặc chỉ có khoảng trắng: báo "Nhập địa điểm quay" tại ô nhập, giữ nguyên kết quả cũ.
- Không có trạng thái đang tải, vì dữ liệu có sẵn.

## Yêu cầu chung

- Dùng tốt từ màn hình rộng 360px đến máy tính.
- Thao tác được bằng bàn phím, ô nhập có nhãn, trình đọc màn hình biết khi có kết quả mới.

## Ngoài phạm vi

Gọi AI thật, lưu shot list, sao chép, xuất PDF, chạy offline (thẻ riêng), tài khoản.

## Để lại cho bước sau

- Hướng hình ảnh: chưa có `DESIGN.md`, sẽ chọn bằng `impeccable` trước khi dựng giao diện.
- Kiểm thử: repo chưa có trình chạy test. Plan sẽ thêm và đưa vào CI.
- Khi gọi AI thật, chỉ thay nguồn dữ liệu, giữ nguyên dạng của một gợi ý.
