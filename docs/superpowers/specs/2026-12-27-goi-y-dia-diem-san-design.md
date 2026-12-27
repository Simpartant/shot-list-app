# Gợi ý địa điểm khi đang gõ, bằng danh sách có sẵn

Ngày: 2026-12-27. Trạng thái: đã duyệt.

## Mục tiêu

Gõ tới đâu hiện gợi ý tới đó, không tốn tiền, không cần tài khoản, không phụ thuộc dịch vụ ngoài.

Bổ sung cho `2026-12-27-doi-sang-nominatim-design.md`: nút "Tìm địa điểm" và cách gọi Nominatim giữ nguyên.

## Cách hoạt động

1. Gõ từ 3 ký tự thì hiện ngay tối đa 5 nơi khớp trong danh sách có sẵn. Không gọi gì ra ngoài.
2. Chọn một nơi thì có ngay gợi ý góc quay đúng loại và ảnh tham khảo, như chọn từ Nominatim.
3. Nút "Tìm địa điểm" (tìm trên Nominatim) chỉ hiện khi gõ từ 3 ký tự mà không khớp nơi nào, khi danh sách tải lỗi, hoặc để thử lại sau lỗi tìm (chủ dự án đổi ngày 2026-12-27). Kết quả bản đồ nối xuống dưới các gợi ý có sẵn, bỏ mục trùng (chủ dự án đổi ngày 2026-12-27).
4. Sửa chữ thì quay về gợi ý từ danh sách.
5. Không có gì khớp thì hiện "Chưa có trong danh sách." kèm nút "Tìm địa điểm".
6. Phím Enter (chủ dự án đổi ngày 2026-12-27), phím trên bàn phím điện thoại ghi "Tìm kiếm":

| Đang ở đâu | Bấm Enter |
|---|---|
| Đã chọn một dòng bằng phím mũi tên | lấy dòng đó |
| Đang gõ, chưa chọn dòng nào | tìm trên Nominatim, hiện danh sách kết quả |
| Vừa tìm xong, đang có kết quả | lấy dòng đầu tiên |
| Không tìm thấy, hoặc mất mạng | ra 9 cảnh theo chữ đã gõ |
| Gõ dưới 3 ký tự | ra 9 cảnh theo chữ đã gõ |

7. Cuối danh sách gợi ý có sẵn luôn có dòng "Tìm “…” trên bản đồ", bấm vào thì tìm trên Nominatim.

## Cách khớp chữ

- Không phân biệt hoa thường. Gõ không dấu vẫn ra; gõ có dấu thì phải đúng dấu.
- Mỗi từ đã gõ phải là phần đầu của một từ trong tên: "bến th" ra "Chợ Bến Thành".
- Xếp: nơi nổi tiếng (có mục Wikidata) trước, rồi tên bắt đầu bằng chữ đã gõ, rồi tên ngắn (chủ dự án đổi ngày 2026-12-27).

## Danh sách

Lấy từ OpenStreetMap, chỉ nơi có tên ở Việt Nam. Số đếm ngày 2026-12-27:

| Loại trong app | Nguồn trên OpenStreetMap | Số nơi |
|---|---|---|
| Đền chùa, nhà thờ | nơi thờ tự | khoảng 6.300 |
| Chợ | chợ | khoảng 1.700 |
| Công trình | di tích, điểm tham quan, bảo tàng, cầu và tháp nổi tiếng | khoảng 2.900 |
| Thiên nhiên | công viên, thác, đỉnh núi nổi tiếng | khoảng 1.700 |
| Hồ nước | hồ, hồ chứa | khoảng 1.400 |
| Bãi biển | bãi biển | khoảng 160 |

Tổng khoảng 14.000, sẽ ít hơn sau khi bỏ mục trùng và tên chung chung (chỉ có "Chợ", "Công viên").

- Mỗi mục gồm: tên, tỉnh hoặc thành phố, loại.
- **Không có** quán cà phê, đường phố, nhà hàng, khách sạn: quá nhiều và hay đổi. Những nơi này dùng nút "Tìm địa điểm".

## Kỹ thuật

- `scripts/build-places.mjs` lấy dữ liệu qua Overpass theo từng tỉnh rồi ghi ra `src/lib/places/places.json`. Chạy tay khi muốn cập nhật, không chạy lúc build.
- App chỉ tải danh sách khi người dùng chạm vào ô nhập, để trang mở không chậm hơn. Ước tính tệp nén khoảng 200–300 KB; số thật ghi trong PR, nếu quá 500 KB thì hỏi lại chủ dự án.
- Chưa tải xong hoặc tải lỗi thì ô nhập vẫn gõ và gửi được, nút "Tìm địa điểm" vẫn chạy.
- Không thêm thư viện.

## Giấy phép

Dữ liệu OpenStreetMap theo [ODbL](https://opendatacommons.org/licenses/odbl/). Repo công khai nên ghi rõ trong README là `places.json` lấy từ OpenStreetMap và theo ODbL. Trang giữ dòng "© OpenStreetMap" có link.

## Xong khi

- Gõ "bến th" và "ben th" đều hiện "Chợ Bến Thành" mà không có lần gọi nào ra ngoài.
- Chọn một nơi thuộc mỗi loại trong bảng đều ra 9 cảnh đúng loại.
- Tên không có trong danh sách vẫn tìm được bằng nút.
- Gõ không bị giật trên điện thoại (chủ dự án thử).
- Không tràn ngang ở màn 320px. Test, lint, kiểm tra kiểu, build và CI đều qua.
- Kiểm lại trên trang thật.

## Không làm trong đợt này

Geoapify hay dịch vụ có khóa, bản đồ, gợi ý theo vị trí hiện tại, tự cập nhật danh sách, chạy khi mất mạng.
