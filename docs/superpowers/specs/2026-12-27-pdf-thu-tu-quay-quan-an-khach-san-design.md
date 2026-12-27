# Lưu PDF, sắp lại thứ tự quay, bộ cảnh quán ăn và khách sạn

Ngày: 2026-12-27. Trạng thái: đã duyệt.

Ba phần độc lập, làm theo thứ tự A, B, C, mỗi phần một PR. Đều miễn phí và không thêm thư viện.

## A. Lưu PDF

Để xem khi không có mạng. Phải lưu trước, lúc còn mạng.

**Cách dùng:** nút "Lưu PDF" cạnh nút "Bắt đầu quay". Bấm vào thì mở hộp in của trình duyệt, chọn "Lưu dưới dạng PDF". Trên iPhone: trong màn in, bấm chia sẻ rồi "Lưu vào Tệp".

**Trong tệp có:**
- Tên địa điểm, tên câu chuyện, tổng số giây, chế độ người quay.
- Đủ 9 cảnh, không phụ thuộc bộ lọc đang chọn. Mỗi cảnh: ô đánh dấu trống, số cảnh, hình vẽ, tên, cỡ cảnh, góc máy, số giây, quay gì, quay thế nào, bố cục, cách chuyển sang cảnh sau.
- Đường bố cục trên hình nếu đang bật.
- Theo thứ tự đang chọn ở phần B.

Không có ảnh tham khảo, nút bấm hay ô tìm kiếm. Khổ A4, không cắt đôi một cảnh giữa hai trang.

**Giới hạn:** trình duyệt nằm trong Zalo hay Facebook có thể không mở được hộp in. Khi đó mở trang bằng Safari hoặc Chrome. App hiện một dòng nhắc ngay dưới nút.

## B. Sắp lại thứ tự quay

Để đỡ kê máy rồi tháo nhiều lần.

Chọn một trong hai: **"Theo video"** (mặc định) hoặc **"Đỡ mất công"**.

"Đỡ mất công" chia 9 cảnh thành ba nhóm có tiêu đề, trong mỗi nhóm giữ thứ tự video:

| Thứ tự | Nhóm | Gồm |
|---|---|---|
| 1 | Cầm tay: cảnh rộng | không cần kê máy, không có bạn trong khung, cỡ toàn hoặc trung |
| 2 | Kê máy hoặc có bạn trong khung | cảnh phải kê máy khi quay một mình, hoặc có câu dành cho người quay giúp |
| 3 | Cầm tay: cận cảnh | phần còn lại |

- Số của mỗi cảnh vẫn là số trong video, để dựng đúng thứ tự. Ví dụ quay cảnh 1, 2, 9 rồi mới tới cảnh 3.
- Câu hướng dẫn chuyển cảnh vẫn tính theo thứ tự video.
- "Bắt đầu quay" và bản PDF đi theo thứ tự đang chọn.
- Thanh câu chuyện ở đầu trang giữ thứ tự video.
- App nhớ lựa chọn trên máy.

App không biết vị trí thật của từng cảnh, nên chỉ gom theo cách cầm máy, không gom theo chỗ đứng.

## C. Bộ cảnh quán ăn và khách sạn

Hai loại mới. "Trong nhà" giữ nguyên cho phòng khách, căn hộ, studio.

| Loại | Nhãn | Câu chuyện |
|---|---|---|
| `restaurant` | Quán ăn, nhà hàng | Một bữa ăn ngon |
| `hotel` | Khách sạn, homestay | Một ngày nghỉ |

| Nhóm | Quán ăn | Khách sạn |
|---|---|---|
| Mở đầu | Mặt tiền quán | Mặt tiền chỗ nghỉ |
| Mở đầu | Không gian quán | Căn phòng nhìn từ cửa |
| Toàn | Bước vào quán | Kéo rèm đón sáng |
| Toàn | Ngồi vào bàn | Bước vào phòng |
| Trung | Gắp miếng đầu tiên | Ngả người lên giường |
| Trung | Chan nước hoặc chấm | Ngồi ngắm ra cửa sổ |
| Cận | Khói bốc từ món | Đèn đầu giường |
| Cận | Đũa gắp sát món | Khăn và đồ dùng xếp sẵn |
| Đặc biệt | Cả bàn nhìn từ trên | Cảnh ngoài cửa sổ qua khung |

18 hình vẽ mới, kèm đường bố cục. Cảnh có người có thêm câu cho chế độ có người quay giúp. Câu hướng dẫn nhắc xin phép quán, không quay rõ mặt khách khác.

**Nhận ra loại:**

| Loại | Chữ gõ | Từ bản đồ |
|---|---|---|
| Quán ăn | nhà hàng, quán ăn, tiệm ăn, quán phở, quán cơm, quán nhậu | restaurant, fast_food, food_court |
| Khách sạn | khách sạn, homestay, resort, nhà nghỉ | hotel, guest_house, hostel, motel, resort |

Danh sách gợi ý có sẵn vẫn không chứa quán ăn và khách sạn, tìm chúng bằng "Tìm trên bản đồ".

## Xong khi

- Lưu PDF trên Chrome máy tính ra đủ 9 cảnh, chữ tiếng Việt đúng dấu, hình hiện đủ, không cảnh nào bị cắt đôi.
- Chủ dự án lưu thử PDF trên điện thoại thật.
- Chọn "Đỡ mất công" thì đủ 9 cảnh, không trùng, số cảnh giữ nguyên; tải lại trang vẫn nhớ.
- "Nhà hàng" và "khách sạn" ra đúng bộ cảnh; 18 hình soát ở cỡ lớn.
- Không tràn ngang ở màn 320px. Test, lint, kiểm tra kiểu, build và CI đều qua.
- Kiểm lại trên trang thật.

## Không làm trong đợt này

Chạy app khi mất mạng (vẫn ở Backlog), kéo thả tự sắp thứ tự, gửi PDF qua email, thêm quán ăn và khách sạn vào danh sách có sẵn.
