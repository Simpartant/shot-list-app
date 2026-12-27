# Màn hình gọn: ít nút hơn

Ngày: 2026-12-27. Trạng thái: đã duyệt.

## Vấn đề

Trên điện thoại (390×844), phần đầu trang có 25 nút và ô bấm, cảnh đầu tiên bắt đầu ở điểm 772 trên 844. Nút nào cũng nổi như nhau, dãy số và nút lọc làm lại việc của danh sách.

## Mục tiêu

Màn đầu thấy ngay danh sách cảnh, chỉ có một nút chính là "Bắt đầu quay".

## Khi đã có kết quả

Phần đầu, từ trên xuống:

1. Ô tìm địa điểm, có hình kính lúp.
2. Tên câu chuyện và dòng "Đã quay 0/9 · khoảng 41 giây". Tên địa điểm đã có trong ô tìm nên không lặp lại trên màn hình, vẫn đọc được bằng trình đọc màn hình.
3. Ô chọn loại địa điểm dạng viên nhỏ, và nút "Tùy chọn".
4. Thanh tiến độ 9 đoạn, chỉ để xem, đoạn đã quay được tô.

Danh sách cảnh: mỗi dòng có số trong vòng tròn màu theo nhóm, hình nhỏ, tên, cỡ cảnh và số giây, nhãn "Kê máy" nếu cần, nút tròn đánh dấu đã quay (vùng bấm tối thiểu 44px).

| | Điện thoại | Máy tính (từ 1024px) |
|---|---|---|
| "Bắt đầu quay" | cố định dưới đáy, không che cảnh cuối | ở góc phải phần đầu |
| "Lưu PDF" | trong "Tùy chọn" | ngoài, cạnh "Tùy chọn" |
| Chi tiết cảnh | chạm vào dòng thì mở ngay dưới, chạm lần nữa thì đóng; lúc đầu không cảnh nào mở | cột bên phải, chọn sẵn cảnh đầu chưa quay |

Chi tiết cảnh giữ: hình lớn, quay gì, cách quay, chuyển cảnh, bố cục. Bỏ nút "Đánh dấu đã quay" và công tắc đường bố cục ở đây vì đã có ở dòng và trong "Tùy chọn".

## Thứ tự quay

"Theo video" hoặc "Đỡ mất công" nằm ngay trên danh sách cảnh, không nằm trong "Tùy chọn", để người dùng thấy là có (chủ dự án đổi ngày 2026-12-27).

## Tùy chọn

Bảng trượt từ dưới lên trên điện thoại, hộp giữa màn trên máy tính. Gồm:

- Người quay: "Một mình" hoặc "Có người quay giúp".
- Đường bố cục trên hình: bật, tắt.
- "Lưu PDF" (chỉ trên điện thoại).

Đổi là áp dụng ngay. Đóng bằng nút "Xong", phím Esc hoặc chạm ra ngoài; đóng xong con trỏ về lại nút "Tùy chọn".

## Chuyển chỗ

| Hiện tại | Mới |
|---|---|
| Ghi chú Nominatim và © OpenStreetMap dưới ô tìm | trong danh sách gợi ý khi đang mở; © OpenStreetMap thêm ở cuối trang |
| Nhắc mở bằng Safari hoặc Chrome | hiện sau khi bấm "Lưu PDF" |
| "3 cảnh cần chỗ kê máy. Ở nơi đông người…" | dòng đầu của chế độ quay, chỉ khi quay một mình và có cảnh kê máy |
| "Dữ liệu mẫu, chưa phải gợi ý riêng…" | cuối trang |

"Chưa nhận ra loại địa điểm" và báo lỗi giữ nguyên chỗ.

## Bỏ hẳn

- Nút "Gợi ý góc quay" khi đã có kết quả: bấm Enter hoặc chọn một gợi ý. Lúc chưa có kết quả, nút vẫn còn.
- Thanh câu chuyện 1–9 và 5 nút lọc nhóm, kèm mã của chúng (`story-strip.tsx`, `view.ts` phần lọc).

## Không đổi

Chế độ quay (trừ dòng nhắc kê máy), bản PDF, hình vẽ, dữ liệu gợi ý, ảnh tham khảo, màu và phông chữ. Không thêm thư viện.

## Xong khi

- Ở 390×844, sau khi có kết quả: phần đầu có 3 thứ bấm được (ô tìm, loại, "Tùy chọn"), cộng nút "Bắt đầu quay" ở đáy, và thấy được ít nhất 6 cảnh.
- Mọi việc làm được trước đây vẫn làm được, trừ lọc theo nhóm.
- Dùng được bằng bàn phím. Không tràn ngang ở màn 320px.
- Test, lint, kiểm tra kiểu, build và CI đều qua. Kiểm lại trên trang thật.

## Không làm trong đợt này

Đổi màu hay phông, thiết kế lại chế độ quay, chế độ tối, chạy khi mất mạng.
