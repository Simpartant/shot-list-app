<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Luật khi agent tự làm

- Không thêm comment vào code, kể cả comment JSDoc, JSX, CSS hay dòng tắt lint. Cần giải thích thì đặt tên rõ hơn, viết test, hoặc ghi trong `docs/`. Agent con được giao viết code cũng phải theo.
- Không xóa dữ liệu, nhánh, thẻ board hay file không do mình tạo trong việc đang làm. Cần xóa thì hỏi chủ dự án.
- Không để rác trong repo: file tạm, ảnh chụp, log, script thử nghiệm để ngoài repo. Trước khi commit, xem `git status` và chỉ add file thuộc việc đang làm.
- Không thêm thư viện, file hay tính năng ngoài spec đã duyệt.
- Mọi thay đổi vào `main` đi qua PR có CI xanh. Không force-push.
- Vẫn phải hỏi chủ dự án khi: tốn tiền, công khai thông tin, đăng nhập hoặc cấp quyền, riêng tư, đổi hướng sản phẩm.
