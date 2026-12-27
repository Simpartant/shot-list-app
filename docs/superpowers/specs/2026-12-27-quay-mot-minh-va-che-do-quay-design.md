# Quay một mình, chế độ quay và chuyển cảnh

Trạng thái: đã duyệt ngày 2026-12-27.

## Vì sao
Creator thường tự quay. Cách quay hiện tại trộn hai hoàn cảnh: đa số viết cho người quay một mình, vài cảnh giả định có người đi cùng. Ngoài hiện trường, danh sách kèm chi tiết có nhiều thứ phải lướt giữa hai cảnh.

## Phần 1: Một mình hay có người quay giúp
- Công tắc hai lựa chọn "Một mình" và "Có người quay giúp", mặc định "Một mình". Nhớ trên máy.
- "Một mình" giữ câu "Cách quay" hiện có, sửa câu nào đang giả định có người khác.
- Khoảng 40 cảnh người quay tự xuất hiện trong hình (kê máy rồi bước vào) có thêm câu cho "Có người quay giúp": người giúp đứng đâu, giữ máy ra sao. Cảnh còn lại dùng chung một câu.
- Cảnh cần kê máy, khi ở "Một mình", có nhãn "Cần chỗ kê máy". Đầu câu chuyện ghi số cảnh cần kê máy, kèm lời nhắc không để máy xa tầm mắt ở nơi đông người.
- Hình vẽ và bố cục không đổi theo lựa chọn.

## Phần 2: Chế độ quay
- Nút "Bắt đầu quay" trên dải câu chuyện. Mở màn hình kín, mỗi lần một cảnh, bắt đầu ở cảnh chưa quay đầu tiên.
- Màn hình gồm: số cảnh và thanh tiến độ, hình lớn, tên, cỡ cảnh, góc máy, số giây, "Cách quay", tên bố cục, công tắc lưới.
- Nút lớn ở đáy, bấm được bằng một tay: "Đã quay, sang cảnh kế". Cạnh đó là "Cảnh trước" và "Bỏ qua". Vuốt ngang cũng chuyển cảnh.
- "Đã quay, sang cảnh kế" đánh dấu rồi nhảy tới cảnh chưa quay tiếp theo, hết thì quay vòng lại cảnh đã bỏ qua.
- Quay đủ 9 cảnh: màn hình báo xong, có nút về danh sách.
- Giữ màn hình sáng khi đang ở chế độ quay (Wake Lock). Trình duyệt không hỗ trợ thì bỏ qua, không báo lỗi.
- Thoát bằng nút đóng, phím Esc hoặc nút quay lại của điện thoại, về đúng cảnh đang xem.
- Dấu "Đã quay" dùng chung với danh sách.

Không có đồng hồ đếm giây: điện thoại đang quay thì không xem được app cùng lúc.

## Phần 3: Gợi ý chuyển cảnh
Mỗi cặp cảnh liền nhau trong câu chuyện (8 cặp, 10 loại địa điểm) gắn một cách chuyển.

| Cách chuyển | Lúc quay cần làm | Lúc dựng |
|---|---|---|
| Cắt thẳng | Không cần gì | Nối hai cảnh |
| Cắt theo hành động | Làm cùng một động tác ở cuối cảnh trước và đầu cảnh sau | Cắt giữa động tác |
| Cắt khớp hình | Đặt hai vật giống hình dạng vào cùng một chỗ trong khung | Cắt khi hai hình trùng vị trí |
| Che ống kính | Cuối cảnh che kín bằng tay hoặc vật, đầu cảnh sau mở ra | Cắt lúc khung tối |
| Lia nhanh | Cuối cảnh lia nhanh một hướng, đầu cảnh sau lia tiếp cùng hướng | Cắt giữa đoạn nhoè |
| Ra và vào khung | Đi ra khỏi khung, cảnh sau đi vào từ phía đối diện | Cắt khi khung trống |
| Âm thanh đi trước | Thu thêm vài giây tiếng ở chỗ quay | Cho tiếng cảnh sau vào sớm (J cut) |

- Phần lớn là cắt thẳng. Mỗi câu chuyện có nhiều nhất 3 cách chuyển khác cắt thẳng, để video không rối.
- Cách chuyển cần làm lúc quay phải hiện ở cả hai cảnh: "Cuối cảnh: …" ở cảnh trước, "Đầu cảnh: …" ở cảnh sau, trong chi tiết và trong chế độ quay.
- Khi quay một mình, không gợi ý cách chuyển cần người thứ hai, hoặc cần cầm máy mà cảnh đó đang kê máy.
- Cảnh 9 không có cách chuyển.

## Nghiệm thu
1. 390×844 và 320×568: trong chế độ quay, hình, "Cách quay" và nút chính dùng được; chữ dài thì chỉ phần chữ cuộn, nút luôn thấy.
2. Đổi "Một mình" sang "Có người quay giúp" đổi đúng câu; tải lại trang vẫn nhớ.
3. Làm được mọi việc bằng bàn phím; focus không lọt ra sau màn hình kín.
4. Đóng bằng cả ba cách; nút quay lại không đưa người dùng rời app.
5. Trình duyệt không cho lưu hoặc không có Wake Lock vẫn dùng được.
6. Mỗi câu chuyện đủ 8 cách chuyển, nhiều nhất 3 cách khác cắt thẳng; câu "Đầu cảnh" khớp với "Cuối cảnh" của cảnh trước.
7. Test, lint, tsc, build qua. Không thêm thư viện, không comment trong code.

## Ngoài phạm vi
Chạy khi mất mạng (thẻ PWA riêng), đồng hồ và ghi hình trong app, điều khiển từ máy thứ hai, lưu nhiều buổi quay, đổi thứ tự cảnh, hiệu ứng chuyển cảnh trong app dựng, video mẫu.

## Task
| Mảng | Việc | Sau |
|---|---|---|
| BE | Câu "Có người quay giúp", cờ "cần kê máy", lưu lựa chọn, hàm tìm cảnh kế, test | — |
| BE | Danh mục cách chuyển, gắn cho 80 cặp cảnh, test | — |
| FE | Công tắc và nhãn kê máy | BE |
| FE | Hiện cách chuyển trong chi tiết | BE |
| FE | Màn hình chế độ quay | BE |
| QC | Thử trên trình duyệt theo nghiệm thu | FE |
| QA | `ba` soát câu chữ quay, `tech-lead` soát code, cập nhật DESIGN.md, PR, merge | QC |
