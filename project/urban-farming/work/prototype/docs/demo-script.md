# Kịch bản demo: Urban Farm, từ One View đến prototype

Dành cho giảng viên, theo thứ tự Lesson 9 (One View, rules) và Lesson 10 (dựng The Second View, review, chia sẻ). Cả buổi khoảng 30 phút.

## Chuẩn bị (2 phút, trước giờ học)

Mở một terminal trong thư mục `work/prototype/`:

```bash
python3 -m http.server 4341
```

Mở sẵn các tab: `http://localhost:4341/showcase/kit.html` (bộ kit: One View, template, màn, cách copy), `http://localhost:4341/showcase/prototypes.html` (prototype dựng từ user flow), `http://localhost:4341/design-system/docs/design-system.html`, `http://localhost:4341/e2e-high-level-flow/urban-farm/screens/cart.html?demo` (có sẵn đơn mẫu; không có `?demo` thì giỏ hàng trống), và `http://localhost:4341/design-system/tests/flow.html`. Đặt cửa sổ ở độ rộng điện thoại (390px) khi đi qua các màn.

Trước giờ học, tự đi qua bản lưu trữ ở bước 1 một lần và chọn hai chỗ lệch giữa các màn để chỉ ra; kịch bản này chưa liệt kê chúng vì chưa ai đi hết bản đó.

Trước khi bắt đầu, xoá đơn cũ: mở console ở tab cart và gõ `sessionStorage.clear()`, rồi tải lại tab.

## Các bước

| # | Bài | Nói gì | Mở gì |
|---|---|---|---|
| 1 | L9 mục 1.1 | Dựng từng màn từ đầu thì lệch dần: màu, nút, tên gọi. Đây là bản đầu của dự án này, rộng hơn bản hiện tại (mở bằng màn giới thiệu) và dựng trước khi có hệ thống. Cho học viên tự tìm chỗ lệch giữa các màn: màu nút, thanh điều hướng, tên gọi. | `archive/Urban Farm Prototype (archived).html` |
| 2 | L9 mục 2 | One View là một trang có ba layer: token, component, template. Mở lần lượt Colour, Btn, rồi template `page` (vỏ chung) và `form`. Mỗi component có trạng thái, cách dùng, cách tránh và vấn đề đã biết. | `design-system/docs/design-system.html` |
| 3 | L9 mục 4 | Rules cho AI: một file mục lục, và mỗi việc chỉ đọc đúng rule của việc đó. Mở `AGENTS.md`, rồi `rules/tokens.md` ("Do", "Don't", "Check"). | `AGENTS.md`, `rules/tokens.md` |
| 4 | L10 mục 1.1 | Không bảo AI dựng ngay. Gửi prompt xin kế hoạch màn trước (bên dưới), sửa kế hoạch, rồi dựng một màn và dừng lại. Đừng chạy AI thật ở đây: cho xem kết quả đã có, cart rồi checkout, vì chúng được dựng đúng cách này. | `screens/cart.html?demo`, `screens/checkout.html?demo` |
| 5 | L10 mục 1.4 | Review là phần dài nhất. Bằng chứng là trang đã mở, không phải bản tóm tắt của AI. Mở bảng so với Figma, chỉ ra một lỗi được sửa ở layer component (màu nút) chứ không sửa từng màn. Sau đó làm phần "Đổi một token" bên dưới. | `docs/figma/screen-diff.md`, `design-system/tokens/tokens.css` |
| 6 | L10 mục 1.1 | Kiểm tra có máy chạy: `check.js` bắt giá trị thô, `test.html` kiểm component, `flow.html` kiểm các luật thanh toán. Chạy lần lượt, cả hai tab phải có tiêu đề PASS. | `design-system/tests/` |
| 7 | L10 mục 2 | Chia sẻ có ba thứ: đường dẫn, file rules, và danh sách điều chưa làm. Mở danh sách và đọc to ba mục: chưa có dark mode, chưa có độ rộng thứ hai, vài quyết định chủ sản phẩm còn mở. | `KNOWN-GAPS.md` |

### Prompt cho bước 4

Prompt thứ nhất, chỉ xin kế hoạch:

```text
Tôi muốn dựng prototype cho một journey: người mua đi từ giỏ hàng đến đặt hàng thành công
(Giỏ hàng, Check out, Delivery type, Payment, Order placed).
Người dùng: người mua rau củ từ nông trại đô thị. Câu hỏi tôi muốn kiểm: người mua có hoàn tất
được đơn ngay lần đầu mà không cần ai hỗ trợ không?
Chưa viết code. Hãy đưa tôi Screen plan: mỗi màn gồm mục đích,
template, component, state. Dùng shell và template đã có.
```

Prompt thứ hai, sau khi sửa kế hoạch:

```text
Dựng màn 1 theo Screen plan. Chỉ dùng shell, template, component và token đã có.
Dừng lại để tôi xem trước khi làm màn 2.
```

Câu hỏi này cũng được ghi ở `rules/scope.md` và `README.md` của prototype. Với học viên, hãy nói rõ: prototype dùng để học cách làm, chưa phải bằng chứng rằng người mua thật hoàn tất được đơn. Muốn trả lời câu hỏi đó thì cần test với người mua thật.

### Đổi một token (bước 5)

Mục đích: cho học viên thấy token là layer rộng nhất, đổi một dòng thì mọi màn đổi theo.

1. Mở `design-system/tokens/tokens.css`, kéo xuống khối cuối "Contrast fix, light mode".
2. Dòng `--primary-main: var(--primary-dark);` đổi thành `--primary-main: var(--info-dark);`.
3. Tải lại và đi qua năm màn: nút chính ở Cart, Check out, Delivery type, Payment và Order placed đều đổi từ xanh lá sang xanh dương, không sửa file màn nào.
4. Nói rõ: component và template thì không tự đổi như vậy. Chỉ token tự cập nhật; thay đổi ở component phải đi qua prompt có kiểm soát.
5. **Đổi lại** dòng đó về `var(--primary-dark)` trước khi tiếp tục. Chạy lại `node design-system/tests/check.js`: không in gì và thoát với mã 0 là xong.

## Nếu học viên hỏi

- **"Sao nút chính xanh đậm hơn Figma?"** Màu xanh Figma không đủ độ tương phản 4,5 : 1 với chữ trắng. Prototype dùng sắc đậm hơn và ghi trong `KNOWN-GAPS.md`.
- **"Sao không có tiền mặt?"** Quyết định của chủ sản phẩm: chỉ thanh toán bằng thẻ, PayPal hoặc chuyển khoản. Luật này có test trong `flow.html`.
- **"Sao Check out có chữ 'Continue to payment' mà Figma ghi 'Check out'?"** Còn trong danh sách quyết định mở của `docs/figma/screen-diff.md`.
- **"Có chạy trên điện thoại thật không?"** Chưa thử trên máy thật. Đã đo ở 320, 360, 390 và 768 px: không có cuộn ngang. Trên màn rộng, app là một cột tối đa 390px đặt giữa trang, chưa có bố cục máy tính bảng hay desktop.

## Lưu ý khi demo

- Số thẻ thử trên màn Payment là `4242 4242 4242 4242`, hạn `09/27`, CVV `123`. Đây là giá trị thử, không phải thẻ thật.
- Ngày "hôm nay" của prototype cố định là 18/07/2026, nên mọi ngày chọn phải từ ngày đó.
- Sau khi đặt đơn, giỏ hàng trống; mở lại `cart.html?demo` để có đơn mẫu mới. Nút "Restart demo" xóa hết và quay về màn chào.
