# Folder rules cho prototype (design ngắn)

## Mục đích
Để AI build đúng. Rule nào không làm AI build khác đi thì không đưa vào.

## Cách làm đã chọn
- **A (đã chọn):** folder `rules/`, `AGENTS.md` làm mục lục. Công cụ nào đọc `AGENTS.md` cũng dùng được. Rủi ro: AI phải tự mở file.
- B: `.claude/rules/`, tự nạp nhưng chỉ Claude dùng được.
- C: một file `AGENTS.md`, đơn giản nhưng không đúng yêu cầu mỗi rule một file.

## Nội dung
| File | Nói gì |
|---|---|
| `rules/scope.md` | Prototype trả lời câu hỏi gì, flow nào làm thật, cái gì giả, mức chi tiết |
| `rules/tokens.md` | Chỉ dùng biến trong `design-system/tokens.css` |
| `rules/components.md` | Chỉ dùng component qua `ui.js`; không sửa `vendor/` ngoài `patch-library.js` |
| `rules/layout.md` | `page()` và ba template; bề rộng mobile |
| `rules/data-and-content.md` | `data/order.js` là nguồn duy nhất; câu chữ, định dạng giá và ngày; chỉ dữ liệu thử |
| `rules/states.md` | Trống, đang tải, lỗi, thành công; đọc `patterns/` trước |
| `rules/accessibility.md` | WCAG 2.1 AA, contrast 4.5:1, mục tiêu bấm 44px |
| `rules/done.md` | Chạy `check.js`, mở `test.html`, ghi chỗ chưa làm vào `KNOWN-GAPS.md` |

Mỗi file có ba phần: **Làm gì · Không làm gì · Cách kiểm tra**, tối đa khoảng 20 dòng.

`AGENTS.md` giữ một dòng cho ba rule dễ vi phạm nhất (token, component, dữ liệu) và một bảng "làm việc gì thì đọc file nào".

## Ràng buộc
- Viết rule bằng tiếng Anh, giống các file hiện có của project.
- Giữ nguyên ý 6 rule hiện tại, không rule nào bị mất.
- `design-system.html` đang là trang tài liệu, không phải màn hình app, nên được miễn rule layout.

## Chưa quyết
- Câu hỏi nghiên cứu mà prototype cần trả lời: chưa có trong project. `scope.md` sẽ ghi `[to confirm]`.
