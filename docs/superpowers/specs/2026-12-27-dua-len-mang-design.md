# Đưa app lên mạng

Ngày: 2026-12-27. Trạng thái: đã duyệt.

## Mục tiêu

Mở được app bằng điện thoại ở chỗ quay, qua một đường link, không cần máy tính ở nhà đang bật.

## Cách làm

Đặt trên Vercel, gói Hobby (miễn phí), nối thẳng với repo `Simpartant/shot-list-app`.

- Mỗi lần merge vào `main`, Vercel tự build và cập nhật trang chính.
- Mỗi PR có một link xem thử riêng.
- Địa chỉ dạng `<tên>.vercel.app`. Không mua tên miền.

Lý do chọn: app viết bằng Next.js nên chạy được ngay, không phải đổi cấu hình build. GitHub Pages cũng miễn phí nhưng chỉ phục vụ trang tĩnh, phải đổi cấu hình và thử lại.

## Cần biết trước khi duyệt

- **Ai có link cũng mở được.** App không có đăng nhập.
- **Gói Hobby chỉ dành cho dùng cá nhân, không thương mại** ([điều khoản](https://vercel.com/docs/limits/fair-use-guidelines)). Nếu sau này dùng app để kiếm tiền hoặc làm việc cho khách thì phải chuyển sang gói trả phí.
- **Tìm địa điểm dùng máy chủ công cộng Photon**, không cam kết luôn chạy và sẽ bóp tốc độ nếu dùng nhiều. Vài người dùng thì ổn. Muốn mở cho nhiều người thì phải tính lại.
- **Dữ liệu:** chữ người dùng gõ được gửi từ trình duyệt tới Photon và Wikimedia Commons như hiện nay. Vercel ghi nhật ký truy cập. Không thêm công cụ đo lường.
- Dấu "Đã quay" lưu theo từng địa chỉ web, nên dấu đã đánh ở `localhost` không chuyển sang link mới.

## Thay đổi trong repo

1. Chặn công cụ tìm kiếm lập chỉ mục trang (`robots: { index: false, follow: false }` trong `src/app/layout.tsx`). Link vẫn mở được bình thường.
2. Khai báo Node 22 trong `package.json` (`engines`), cho trùng với CI.
3. Thay `README.md` mẫu bằng mô tả ngắn: app làm gì, chạy thế nào, link ở đâu.

## Ai làm gì

| Việc | Ai |
|---|---|
| Đăng nhập Vercel bằng GitHub | Chủ dự án |
| Cho Vercel quyền vào đúng một repo `shot-list-app` | Chủ dự án |
| Bấm "Import" repo và "Deploy" | Chủ dự án, theo hướng dẫn từng bước |
| Ba thay đổi trong repo, PR, merge | Claude |
| Kiểm tra trang đã lên | Claude và chủ dự án |

Claude không tự đăng nhập hay cấp quyền thay chủ dự án, và không xin mật khẩu hay mã truy cập.

## Xong khi

- Link chính mở được trên điện thoại bằng 4G, không chung mạng với máy ở nhà.
- Trên link đó: tìm được địa điểm, hiện đủ 9 cảnh, ảnh tham khảo tải được, chế độ quay mở và đóng được, dấu "Đã quay" còn sau khi tải lại.
- Trang trả về thẻ `noindex`.
- Merge một PR thì trang chính tự cập nhật.

Phần thử trên điện thoại thật do chủ dự án làm.

## Khi có lỗi

Bản mới hỏng thì vào Vercel, chọn bản chạy được trước đó và quay lại (rollback). Sửa lỗi qua PR như thường.

## Không làm trong đợt này

Chạy khi mất mạng (PWA), tên miền riêng, đăng nhập, đo lường, gợi ý bằng AI.

Lưu ý: sau đợt này app vẫn **cần mạng** để mở. Chạy khi mất mạng nên là đợt ngay sau.
