# Giao diện mới: "Chương trình liên hoan phim"

Trạng thái: đã duyệt ngày 2026-12-27.

## Vì sao
Chủ dự án thấy giao diện hiện tại: quá nhiều nút, thẻ cảnh dài khó lướt, màu và chữ nhạt, hình đơn giản. Dùng cả trên điện thoại lẫn máy tính. Giữ 90 hình vẽ.

## Màn hình
Từ trên xuống:
1. **Đầu trang** (nền tím): tên app (ẩn dưới 640px), ô tìm địa điểm, nút gửi, ô chọn "Loại địa điểm" (`<select>` gốc, thay 10 nút). Dòng cho biết chữ gõ được gửi tới Photon và nguồn OpenStreetMap vẫn giữ.
2. **Dải câu chuyện** (cùng nền tím): tên câu chuyện, "Đã quay x/9 · N giây", thanh 9 đoạn, chú thích 5 nhóm.
3. **Ghi chú**: "Dữ liệu mẫu…" và thông báo gợi ý chung khi chưa nhận ra loại.
4. **Danh sách và chi tiết**. Từ 1024px: danh sách trái 420px, chi tiết phải, chi tiết dính khi cuộn. Dưới 1024px: một cột, chi tiết mở ngay dưới dòng được chọn.
5. **Ảnh tham khảo** (khi chọn địa điểm từ gợi ý).

## Hành vi
- Luôn có một cảnh đang chọn. Mặc định là cảnh chưa quay đầu tiên; quay hết thì cảnh 1.
- Dòng danh sách: hình nhỏ 104px, số và tên, cỡ cảnh · góc máy · giây, ô "Đã quay". Bấm dòng thì chọn; bấm ô thì chỉ đánh dấu.
- Chi tiết: hình lớn trong khung tối, tên, thông số, "Quay gì", "Cách quay", bố cục (mở giải thích), công tắc lưới, nút "Đánh dấu đã quay" / "Bỏ đánh dấu".
- Thanh 9 đoạn: độ rộng theo số giây, rộng tối thiểu 24px, cao 44px. Bấm để chọn cảnh. Cảnh đã quay hiện dấu ✓, không làm mờ màu.
- Chú thích nhóm là nút lọc; bấm lại để bỏ lọc. Khi lọc, danh sách chỉ hiện nhóm đó, thanh vẫn đủ 9, cảnh đang chọn chuyển về cảnh đầu nhóm. Bấm đoạn ngoài nhóm thì bỏ lọc.
- Đổi địa điểm hoặc loại: bỏ lọc, chọn lại theo mặc định. Đổi cảnh: đóng phần giải thích bố cục.

## Hình thức
- Màu: tím `#35124d` (đầu trang, viền chọn), mực `#1d0f2b`, chữ phụ `#655574`, nền `#f6f3f9`, khung hình `#14081f`, vàng `#ffc53d` (hành động chính).
- Nhóm cảnh: giới thiệu `#ffc53d`, toàn `#ff8a5c`, trung `#f27bb5`, cận `#8fd3c8`, đặc biệt `#b9a7ff`. Luôn kèm số hoặc chữ, không chỉ dùng màu.
- Chữ: tiêu đề Bricolage Grotesque 600/800, thân Be Vietnam Pro. Cả hai qua `next/font`, có subset `vietnamese`.
- Phẳng, không đổ bóng, chỉ chế độ sáng, không thêm chuyển động.

## Giữ nguyên
90 hình và dữ liệu cảnh; dấu "Đã quay" và loại đã chọn trong localStorage (không đổi khóa); tìm địa điểm, bàn phím và bộ gõ tiếng Việt; ảnh tham khảo; toàn bộ câu chữ cảnh báo.

## Nghiệm thu
1. 390×844: sau khi gửi, thấy thanh 9 đoạn và ít nhất một hình mà không cần cuộn. 1280×800: thấy danh sách và hình lớn.
2. Không tràn ngang ở 320, 390, 768, 1280px.
3. Làm được mọi việc bằng bàn phím; focus nhìn thấy trên nền tím và nền sáng.
4. Chữ đạt tương phản 4.5:1; vùng bấm tối thiểu 24×24, nút chính 44px.
5. Dấu "Đã quay" lưu từ bản cũ vẫn hiện.
6. Mỗi hình và phần chi tiết chỉ có một bản trong DOM.
7. `npm test`, lint, `tsc`, build đều qua; console không lỗi.

## Ngoài phạm vi
Vẽ lại hình, chế độ tối, PWA/offline, đổi nội dung gợi ý, thêm thư viện.

## Task

| # | Mảng | Việc | Xong khi | Sau |
|---|---|---|---|---|
| B1 | BE | Hàm thuần: cảnh chọn mặc định, độ rộng đoạn, lọc nhóm (`src/lib/shots/view.ts`) | Có test cho 0/9, 9/9, đang lọc | — |
| F1 | FE | Token màu, hai font, brief hướng thiết kế (`globals.css`, `layout.tsx`, `.impeccable/surfaces`) | Build qua, chữ Việt đúng dấu | — |
| F2 | FE | Đầu trang: tìm địa điểm, ô chọn loại | Test tìm và đổi loại qua | F1 |
| F3 | FE | Dải câu chuyện: thanh 9 đoạn, chú thích lọc | Nghiệm thu 3, 4 cho phần này | B1, F1 |
| F4 | FE | Danh sách và chi tiết, hai bố cục màn hình | Nghiệm thu 1, 2, 6 | B1, F3 |
| F5 | FE | Trạng thái trống, lỗi, ảnh tham khảo theo kiểu mới | Đủ mọi trạng thái | F4 |
| QC1 | QA | Kiểm trên trình duyệt: 4 cỡ màn, bàn phím, localStorage cũ, chặn mạng tới Photon và Wikimedia, tên rất dài | Bảng đạt/không đạt theo nghiệm thu, kèm ảnh chụp ngoài repo | F5 |
| QA1 | QA | Soát code và thiết kế, cập nhật DESIGN.md, PR, CI, merge | CI `main` xanh, thẻ ở Done | QC1 |

B1 nhỏ vì đây là thay giao diện, không có API hay cơ sở dữ liệu.

## Ai làm gì
Dự án không có agent riêng cho FE, BE hay QC. Phiên chính viết code và kiểm thử; agent dùng để soát với góc nhìn mới.

| Lúc | Agent | Đưa cho nó | Nhận về |
|---|---|---|---|
| Trước khi code | `ba` | Spec này, PRODUCT.md | Trạng thái còn thiếu, câu chữ chưa rõ, việc người quay không làm được |
| Trước khi code | `tech-lead` | Spec, `shot-suggester.tsx`, test hiện có | Cách dựng một DOM cho hai bố cục, test nào sẽ vỡ, rủi ro |
| Sau QC1 | `tech-lead` | Diff của nhánh | Lỗi theo mức nặng, có `file:dòng` |
| Sau QC1 | `impeccable-finish-reviewer` | Ảnh chụp, spec, brief hướng thiết kế | Danh sách sửa theo thứ tự |
| Sau khi sửa | `impeccable-documenter` | Bản đã xong | DESIGN.md mới |

Không dùng: `impeccable-motion-reviewer` (không thêm chuyển động), `impeccable-asset-producer` (không có ảnh raster), `impeccable-manual-edit-applier`.

Skill: `frontend-design` và `impeccable` khi dựng; `vercel-react-best-practices` khi viết component; `web-design-guidelines` và `webapp-testing` ở QC1.

### Để làm tốt nhất
- F2–F5 cùng sửa `shot-suggester.tsx`: làm lần lượt, không giao song song.
- Mỗi agent bắt đầu từ số không: ghi rõ đường dẫn file, tiêu chí và dạng kết quả cần trả.
- Agent soát không tự sửa code; phiên chính kiểm lại từng lỗi rồi mới sửa.
- Đọc hướng dẫn `next/font` trong `node_modules/next/dist/docs/` trước F1 (AGENTS.md).
- Tối đa một vòng sửa và một vòng soát lại, còn gì thì ghi vào PR.
