# Đổi dịch vụ tìm địa điểm sang Nominatim

Ngày: 2026-12-27. Trạng thái: đã duyệt.

## Vì sao

Photon (`photon.komoot.io`) đang từ chối kết nối, nên trang đã đưa lên mạng không hiện được địa điểm nào.

## Thay đổi so với hiện nay

| | Hiện nay | Sau khi đổi |
|---|---|---|
| Dịch vụ | Photon | Nominatim của OpenStreetMap |
| Khi nào tìm | Tự tìm khi đang gõ | Chỉ khi bấm nút "Tìm địa điểm" |

Thay phần "Tìm địa điểm" trong `2026-12-27-tim-dia-diem-design.md`. Các phần còn lại của spec đó giữ nguyên.

## Màn hình

- Thêm nút **"Tìm địa điểm"** ngay cạnh ô nhập. Màn hẹp thì ô nhập và nút này chung một hàng, "Gợi ý góc quay" ở hàng dưới. Nút này là nút phụ (viền trắng), "Gợi ý góc quay" vẫn là nút vàng chính.
- Phím Enter giữ như cũ: đang chọn một dòng trong danh sách thì lấy dòng đó, còn lại thì ra gợi ý góc quay.
- Bấm "Tìm địa điểm" xong thì hiện tối đa 5 địa điểm, chọn bằng chạm, chuột hoặc phím mũi tên. Chọn một địa điểm thì có ngay gợi ý, như cũ.
- Sửa chữ trong ô thì danh sách cũ ẩn đi.

| Tình huống | Hiện gì |
|---|---|
| Ít hơn 3 ký tự | "Gõ ít nhất 3 ký tự để tìm địa điểm." |
| Đang tìm | "Đang tìm…", nút bị khóa |
| Không có kết quả | "Không thấy địa điểm nào. Bạn vẫn có thể bấm “Gợi ý góc quay”." |
| Lỗi, hoặc quá 10 giây | "Không tìm được địa điểm lúc này. Bạn vẫn có thể bấm “Gợi ý góc quay”." |

Dòng ghi chú đổi thành: "Khi bấm Tìm địa điểm, chữ bạn gõ được gửi tới Nominatim. Dữ liệu © OpenStreetMap."

## Cách gọi

- Trình duyệt gọi thẳng `https://nominatim.openstreetmap.org/search` với `format=jsonv2`, `limit=5`, `addressdetails=1`, `accept-language=vi`, ưu tiên vùng Việt Nam (`viewbox=102,24,110,8`, không chặn kết quả ở nước khác).
- Loại địa điểm lấy từ `category` và `type`, dùng lại bảng đoán đang có. Khu vực lấy từ thành phố hoặc tỉnh, kèm quốc gia.
- Địa chỉ dịch vụ để ở một chỗ duy nhất trong `src/lib/places/search.ts` để đổi nhanh.

## Quy định của Nominatim

[Quy định sử dụng](https://operations.osmfoundation.org/policies/nominatim/) và cách app tuân theo:

| Quy định | App làm gì |
|---|---|
| Cấm tự gợi ý khi đang gõ | Chỉ gọi khi bấm nút |
| Tối đa 1 lần gọi mỗi giây, **tính chung mọi người dùng trang** | Khóa nút khi đang tìm, mỗi máy cách nhau ít nhất 1 giây. Không kiểm soát được tổng của nhiều người |
| Gọi lặp cùng một câu có thể bị chặn | Nhớ kết quả trong lúc trang đang mở |
| Phải cho biết ai đang gọi | Trình duyệt tự gửi địa chỉ trang (Referer). Không đặt chính sách chặn Referer |
| Phải ghi nguồn | Giữ dòng "© OpenStreetMap" có link |
| Không gửi dữ liệu cá nhân | Chỉ gửi chữ trong ô tìm, khi bấm nút |
| Dịch vụ có thể thu hồi quyền hoặc đổi quy định bất cứ lúc nào | Lỗi thì app vẫn ra gợi ý được |

Quy định khuyên đặt máy chủ trung gian có nhớ đệm "nếu làm được". Đợt này không làm, vì lượng dùng còn rất nhỏ.

**Giới hạn:** cách này hợp với vài người dùng. Nếu nhiều người dùng thì phải chuyển sang dịch vụ có khóa API hoặc máy chủ riêng.

## Xong khi

- Trên https://shot-list-app.vercel.app, gõ "chợ bến thành", bấm "Tìm địa điểm" thì có danh sách; chọn một dòng thì ra 9 cảnh đúng loại chợ.
- Gõ mà không bấm nút thì không có lần gọi nào ra ngoài.
- Không tràn ngang ở màn 320px.
- Test, lint, kiểm tra kiểu, build và CI đều qua.
- README ghi link trang.

## Không làm trong đợt này

Máy chủ trung gian, dịch vụ dự phòng, bản đồ, chạy khi mất mạng.
