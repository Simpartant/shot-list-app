# Bố cục cho góc quay

Trạng thái: đã duyệt ngày 2026-12-27.

## Vấn đề
Mỗi cảnh đã có một dòng bố cục, nhưng là câu chữ tự do: 90 cảnh có hơn 70 cách viết. Người quay không biết có những kiểu nào, không học lại được và không thấy phải đặt chủ thể vào đâu.

## Danh mục 9 bố cục

| Mã | Tên | Là gì | Cách làm trên điện thoại | Hợp khi |
|---|---|---|---|---|
| thirds | Một phần ba | Chủ thể hoặc chân trời nằm trên đường chia ba | Bật lưới của camera, đặt mắt hoặc chân trời lên đường lưới | Người, phong cảnh |
| center | Chính giữa, đối xứng | Chủ thể ở giữa, hai bên cân nhau | Đứng đúng trục giữa, giữ máy không nghiêng | Cổng, mặt tiền, mặt nước in bóng |
| leading | Đường dẫn | Đường trong cảnh dẫn mắt tới chủ thể | Tìm lối đi, lan can, mép nước; cho đường bắt đầu từ cạnh dưới | Phố, hành lang, bờ |
| diagonal | Đường chéo | Chủ thể hoặc dãy vật chạy xéo khung | Đứng lệch góc thay vì đứng vuông | Bàn đồ ăn, sóng, bóng nắng |
| frame | Khung trong khung | Cửa, cửa sổ, vòm lá bao quanh chủ thể | Lùi lại cho mép khung lọt vào hình, chạm lấy nét vào chủ thể | Giới thiệu nơi chốn, người bước vào |
| layers | Tiền cảnh, nhiều lớp | Vật gần, chủ thể, nền | Đặt máy sau một vật, cách ống kính một gang tay trở lên | Cần chiều sâu |
| space | Chừa khoảng trống | Nhiều chỗ trống quanh hoặc trước chủ thể | Để trống phía người nhìn hoặc đi tới | Người đi, người nhỏ giữa trời rộng |
| fill | Lấp đầy khung | Chi tiết hoặc hoa văn chiếm trọn hình | Tiến lại gần thay vì zoom | Cận, đặc tả, mái, gạch |
| triangle | Tam giác | Ba vật hoặc ba điểm thành tam giác | Xếp ba món cao thấp khác nhau | Đồ vật trên bàn |

## Làm gì
1. Mỗi cảnh gắn đúng một mã trong bảng. Câu hiện có giữ lại làm ghi chú đặt chỗ, ví dụ "Một phần ba · Người nhìn về phía sáng". Sửa câu nào lặp lại tên bố cục.
2. Thẻ cảnh: tên bố cục là nút bấm, mở tại chỗ phần "Là gì", "Cách làm" và một sơ đồ nhỏ (9 sơ đồ SVG).
3. Một công tắc "Đường bố cục trên mọi hình" phủ lên mỗi hình đường hướng dẫn của đúng bố cục cảnh đó (chủ dự án đổi ngày 2026-12-27, thay cho lưới một phần ba chung). Một phần ba, chính giữa, lấp đầy khung dùng đường chung; đường dẫn, đường chéo, khung trong khung, tam giác, chừa khoảng trống, tiền cảnh nhiều lớp canh riêng từng hình trong `src/lib/shots/guides.ts`. Vẽ lại hình thì canh lại đường.
4. Khi gắn mã, soát 90 hình: hình nào không thể hiện đúng bố cục thì vẽ lại.
5. Mỗi câu chuyện 9 cảnh dùng ít nhất 4 bố cục khác nhau.

## Nghiệm thu
- 90 cảnh đều có mã hợp lệ; test kiểm tra điều này và điều 5.
- Bấm tên bố cục mở và đóng được bằng chuột, chạm, bàn phím.
- Bật thì mọi hình có đường bố cục của cảnh đó; tắt thì không.
- Màn 375px không tràn ngang. Không cần mạng cho phần bố cục.

## Ngoài phạm vi
Lọc theo bố cục, đổi bố cục cho một cảnh, tỉ lệ vàng, lưới trên camera thật, khung dọc 9:16, ảnh mẫu thật.

## Chia việc
- [BE] Danh mục 9 bố cục, gắn mã cho 90 cảnh, test.
- [FE] Phần giải thích, sơ đồ, công tắc lưới, vẽ lại hình lệch.

## Nguồn tham khảo
- https://www.nofilmschool.com/rules-of-cinematic-framing-and-composition
- https://artlist.io/blog/shot-composition-framing/
- https://www.digitalcameraworld.com/au/features/composition-in-filmmaking-a-guide-to-popular-techniques
- https://www.backstage.com/magazine/article/shot-composition-film-guide-12842/
