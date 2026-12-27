# Tìm địa điểm, góc quay theo chủ thể, ảnh tham khảo

Trạng thái: đã duyệt ngày 2026-12-27 (bản miễn phí)

## Tìm địa điểm
Phần này đã được thay bằng `2026-12-27-doi-sang-nominatim-design.md`.

- Gõ từ 3 ký tự thì hiện tối đa 5 địa điểm (Photon, dữ liệu OpenStreetMap), chờ 350ms giữa các lần gọi. Chọn bằng chuột, chạm hoặc phím mũi tên + Enter.
- Chọn một địa điểm thì có ngay gợi ý. Vẫn gõ tay rồi gửi được, kể cả khi mất mạng.
- Ghi rõ chữ đang gõ được gửi tới dịch vụ bên ngoài, và ghi nguồn OpenStreetMap.

## Loại địa điểm
- Quán cà phê, bãi biển, đường phố, trong nhà, thiên nhiên, chợ, đền chùa/nhà thờ, hồ nước, công trình; còn lại là chung.
- Đoán theo phân loại của địa điểm đã chọn, không có thì theo từ khóa trong tên. Người dùng đổi được bằng nút chọn loại.

## Gợi ý
- Mỗi loại 5 gợi ý: 2 cảnh, 2 chi tiết, 1 người; không trùng cả cỡ cảnh lẫn góc máy.
- Lọc được theo Tất cả / Cảnh / Chi tiết / Người.
- Khung minh họa vẽ khác nhau cho cảnh, chi tiết và người.

## Ảnh tham khảo
- Chỉ khi chọn địa điểm từ danh sách. Tối đa 4 ảnh Wikimedia Commons, kèm tác giả, giấy phép, link.
- Ghi rõ: ảnh về địa điểm, không minh họa từng góc quay. Không có ảnh hoặc lỗi mạng thì ẩn.

## Ngoài phạm vi
Google Places, bản đồ, AI, lưu shot list, chạy offline.
