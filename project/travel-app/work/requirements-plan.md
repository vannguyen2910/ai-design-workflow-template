---
type: "requirements"
title: "Plan PRD"
stage: "Develop"
status: "draft"
summary: "Yêu cầu cho tab Plan: lưu tip một chạm, dán lịch trình do AI viết, sắp xếp linh hoạt theo ngày, đọc và sửa được khi mất mạng."
takeaways:
  - "Mục tiêu: ít nhất 80% người dùng tự lưu tip và nhập lịch trình mà không cần giúp (chưa ai xác nhận)."
  - "Chưa có người dùng thật nào thử tính năng này."
supports:
  - "[[I1]]"
  - "[[I15]]"
  - "[[I16]]"
---

# Plan PRD

## Problem

Người đi du lịch lên kế hoạch bằng nhiều công cụ rời nhau và phải chép tay qua lại. Người được phỏng vấn cho biết:

> "Eight, maybe ten apps per trip, and I copy things between them by hand. If you fix one thing, fix that."

Kế hoạch cũng thay đổi nhiều khi đã đến nơi. Một đánh giá về ứng dụng đối thủ viết:

> "Great itinerary builder but it fell apart the moment we changed our mind on day two."

Trong khảo sát, lập kế hoạch là tính năng được đánh giá quan trọng nhất. Mẫu còn nhỏ, lệch về người trẻ ở châu Á, và chỉ cho biết người ta nói gì chứ chưa cho thấy họ làm gì.

## Users

- **Chính:** người lên kế hoạch kỹ trước chuyến đi rồi đổi nhiều khi đến nơi.
- **Cũng phục vụ:** người chỉ chốt vài việc lớn, còn lại quyết định tại chỗ.


## User stories

1. Khi thấy một tip hay, tôi lưu nó vào chuyến đi bằng một chạm để không phải chép lại.
2. Khi đã có lịch trình do AI viết, tôi dán vào và thấy từng địa điểm nằm đúng ngày.
3. Khi kế hoạch thay đổi, tôi chuyển một địa điểm sang ngày khác mà không phải làm lại cả ngày.
4. Khi mất mạng, tôi vẫn xem và sửa được kế hoạch.

## Requirements

### Must have

| Yêu cầu | Tiêu chí nghiệm thu |
|---|---|
| Tạo chuyến đi | Chỉ bắt buộc điểm đến; ngày có thể thêm sau. Chỉ dùng một nhãn cho nút tạo chuyến. |
| Lưu tip một chạm | Có xác nhận và hoàn tác. Chưa có chuyến thì tạo chuyến rồi lưu luôn tip đang chọn. Khách chưa có tài khoản được mời đăng ký, sau đó tip được lưu. |
| Danh sách linh hoạt | Mỗi chuyến có mục "Chưa xếp ngày" và các ngày. Đổi thứ tự hoặc chuyển ngày được bằng kéo thả và bằng menu. Giờ cụ thể là tuỳ chọn. |
| Thêm và xoá thủ công | Thêm địa điểm bằng tên và ghi chú; xoá thì hoàn tác được. |
| Nhập lịch trình AI | Dán văn bản, xem trước, sửa rồi mới lưu. Nhãn ngày không nằm trong tên địa điểm. Dòng không hiểu được vẫn giữ lại, vào mục "Chưa xếp ngày". |
| Dùng khi mất mạng | Xem và sửa được chuyến đã lưu. Hiện rõ thay đổi nào chưa đồng bộ và tự thử lại. Không thay đổi nào bị mất. |
| Riêng tư | Chuyến đi mặc định chỉ chủ nhân thấy. |

### Should have

- Địa điểm nhập từ AI trông hoàn chỉnh: có ảnh thay thế, ẩn thời lượng khi không biết, ghi rõ là nhập tự động.
- Ngày của chuyến đi dùng chung một nguồn với Journal.

## Flow

1. Vào Plan, tạo hoặc chọn một chuyến.
2. Đưa địa điểm vào: lưu từ Explore, dán lịch trình, hoặc thêm tay.
3. Xếp vào ngày, hoặc để ở "Chưa xếp ngày".
4. Khi đang đi, đổi thứ tự hoặc chuyển ngày.

## States

| Màn hình | Trạng thái cần thiết kế |
|---|---|
| Danh sách chuyến | Chưa có chuyến (không hiện chuyến mẫu), đang tải, lỗi kèm nút thử lại |
| Chi tiết chuyến | Trống, có địa điểm, mất mạng, chưa đồng bộ |
| Nhập lịch trình | Ô trống, đang đọc, xem trước, không nhận ra địa điểm nào, lỗi mà vẫn giữ văn bản đã dán |

## Accessibility

Theo chuẩn WCAG 2.2 AA. Riêng tính năng này: mọi thao tác kéo thả đều có cách làm bằng nút hoặc menu, vùng chạm đủ lớn, trạng thái đồng bộ có chữ chứ không chỉ có màu.

## Risks

- Văn bản do AI viết rất đa dạng nên đọc sai là chuyện sẽ xảy ra. Bước xem trước dùng để giảm rủi ro này. Lỗi giữ nhãn ngày mới chỉ thấy trong một lần test mô phỏng.
- Nhu cầu nhập lịch trình AI mới đến từ một cuộc phỏng vấn.
- Chưa biết vì sao người ta đổi kế hoạch nhiều như vậy.

## Open questions

| Câu hỏi | Ai trả lời |
|---|---|
| Đọc lịch trình bằng quy tắc đơn giản hay bằng mô hình AI? Văn bản có được gửi ra dịch vụ ngoài không? | Đội kỹ thuật và chủ dự án |
| Một chuyến lưu được tối đa bao nhiêu địa điểm? | Đội kỹ thuật |
| Sửa trên hai thiết bị khi mất mạng thì giữ bản nào? | Đội kỹ thuật |
