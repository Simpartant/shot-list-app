# Gợi ý góc quay

Nhập địa điểm quay, nhận câu chuyện 9 cảnh kèm hình minh họa, cách quay, bố cục và cách chuyển cảnh. Giao diện tiếng Việt, làm cho người tự quay video.

Tìm địa điểm dùng [Nominatim](https://operations.osmfoundation.org/policies/nominatim/): chỉ gọi khi bấm nút, tối đa 1 lần mỗi giây cho cả trang.

## Chạy trên máy

Cần Node 22.

```bash
npm ci
npm run dev
```

Mở http://localhost:3000.

## Kiểm tra trước khi mở PR

```bash
npm run lint
npm test
npx next typegen && npx tsc --noEmit
npm run build
```

## Đưa lên mạng

Trang ở https://shot-list-app.vercel.app, chạy trên Vercel, tự cập nhật khi merge vào `main`. Chi tiết ở `docs/superpowers/specs/2026-12-27-dua-len-mang-design.md`.

## Tài liệu

- `DESIGN.md`: quy ước giao diện.
- `docs/superpowers/specs/`: spec của từng tính năng.
