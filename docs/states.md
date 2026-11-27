# Trạng thái giao diện — VectorSpace

Phiên bản: **v1.1 · 26/11/2026**. Mỗi màn hình cần có ít nhất trạng thái mặc định và trạng thái biên phù hợp. Bảng dưới đây là yêu cầu thiết kế, đồng thời ánh xạ tới hành vi hiện có.

## 1. Ngôn ngữ trạng thái

| Mã | Trạng thái | Tín hiệu thị giác | Hành vi |
| --- | --- | --- | --- |
| ST-L | Loading | Skeleton hoặc nút “Đang…” + disabled | Giữ kích thước, không nhấp lại |
| ST-E | Empty | Icon, heading, mô tả, CTA | Không coi là lỗi |
| ST-X | Error | Notice đỏ / inline danger | Giữ dữ liệu đã nhập, nói cách sửa |
| ST-P | Pending | Badge vàng | Có chủ thể/thời gian chờ |
| ST-R | Rejected | Badge đỏ | Nêu lý do nếu có |
| ST-S | Success | Badge xanh / toast / mascot | Xác nhận kết quả rõ ràng |
| ST-D | Disabled | Opacity 55%, cursor not-allowed | Giải thích lý do bằng hint nếu cần |
| ST-C | Confirm | Dialog + nút nguy hiểm | Không thực hiện ngay thao tác huỷ/xoá |
| ST-O | Offline/exception | Toàn trang lỗi / retry | Chỉ dùng cho lỗi thật, không dùng cho empty |

## 2. Ma trận theo màn hình

| Mã | Màn hình | Loading | Empty | Error | Pending/success khác |
| --- | --- | --- | --- | --- | --- |
| VS-01 | Trang chủ | Skeleton hero/section | Khu vực không có dữ liệu | Banner lỗi dùng fallback text | Banner pause/replay |
| VS-02 | Khóa học | Skeleton card | “Không tìm thấy khóa học phù hợp” | Không thể tải dữ liệu | Draft/archived badge |
| VS-03 | Lab 3D | Canvas đang khởi tạo | Preset trống | Không hỗ trợ WebGL/canvas | Preset active |
| VS-04 | Bài giảng | Skeleton nội dung | “Không tìm thấy bài giảng” | Lỗi iframe/mô phỏng | Đã học/chưa học |
| VS-05 | Ma trận | Nút “Đang tính…” | Ô nhập trống | Ô không hợp lệ, suy biến, vô nghiệm | Kết quả + stepper |
| VS-06 | Đề kiểm tra | Bắt đầu đề | “Chưa có đề nào được mở” | Hết giờ/lỗi nháp | Làm bài, nộp, timeout |
| VS-07 | Tự luận | Kiểm tra/nộp | Chưa có câu | Bài <40 ký tự | Nháp, gợi ý, đã nộp |
| VS-08 | Flashcards | Nạp deck | “Không có thẻ phù hợp” | Thẻ không khả dụng | Đã lật, nhớ/ôn |
| VS-09 | Hỏi đáp | Skeleton list | “Không tìm thấy câu hỏi” | ID không tồn tại | Resolved, vote |
| VS-10 | Đăng nhập | “Đang kiểm tra…” | Form trống | Sai khoá, chờ duyệt, bị từ chối/khoá | Success + redirect |
| VS-11 | Đăng ký | “Đang tạo tài khoản…” | — | Form lỗi, email trùng | Success + pending |
| VS-12 | Quên mật khẩu | “Đang gửi…” | — | Email sai | Đã gửi |
| VS-13 | 403 | — | — | Sai vai trò | CTA về chủ/đổi tài khoản |
| VS-14 | 404 | — | — | URL không tồn tại | CTA khóa học/Q&A |
| VS-15 | Tiến độ | Skeleton chart | “Cần đăng nhập” / chưa hoạt động | Không thể tải tiến độ | Hoàn thành bài |
| VS-16 | Soạn bài | Lưu draft | Bài mới trống form | Validation | Published/draft |
| VS-17 | Bài tập/đề | Lưu thay đổi | Chưa có bài tập/đề | Không thể lưu | Open/closed, draft/published |
| VS-18 | Chấm bài | Đang lưu điểm | “Không có bài nộp phù hợp” | Điểm/nhận xét sai | Pending/graded/cancelled |
| VS-19 | Thống kê lớp | Skeleton biểu đồ | Chưa có dữ liệu lớp | Không thể tải | Khoảng thời gian |
| VS-20 | Người dùng | Lưu thao tác | Không có user phù hợp | Không thể duyệt/xoá | Pending/active/rejected/locked |
| VS-21 | Khóa học AD | Lưu | Chưa có khóa/chương | Xác nhận xoá cascade | Draft/archived |
| VS-22 | Dashboard AD | Lưu settings | Không có dữ liệu | Reset lỗi | Maintenance, reset confirm |
| VS-23 | Hồ sơ | Đang lưu | Chưa có bio/hoạt động | Thiếu trường | Đã lưu |
| VS-24 | Cài đặt | Import/export đang chạy | Không có thông báo | JSON sai/quá 5MB | Theme, reduced motion |
| VS-25 | Thông báo | Tải list | “Bạn chưa có thông báo” | Không thể tải | Unread/read |

## 3. Bản mẫu Loading

```html
<div aria-busy="true" aria-label="Đang tải khóa học">
  <div class="skeleton h-40"></div>
  <div class="skeleton h-14"></div>
  <div class="skeleton h-14"></div>
</div>
```

Skeleton phải có `aria-busy` và vùng chứa có tên. Không để skeleton kéo dài vô hạn; có trạng thái lỗi hoặc retry nếu quá thời gian chờ.

Nút loading:

```html
<button class="btn btn-primary" type="submit" disabled>
  Đang kiểm tra…
</button>
```

Không chỉ đổi opacity mà không đổi text: người dùng cần biết hệ thống đang làm gì.

## 4. Bản mẫu Empty

```html
<div class="empty">
  <div class="empty-ic">[icon]</div>
  <h3>Chưa có đề nào được mở</h3>
  <p class="small muted">Khi giảng viên xuất bản đề mới, đề sẽ xuất hiện tại đây.</p>
  <a class="btn btn-soft btn-sm" href="courses.html">Xem khóa học</a>
</div>
```

Empty phải giải thích vì sao rỗng và bước tiếp theo. Không dùng lời “Lỗi” cho trạng thái chưa có dữ liệu.

## 5. Bản mẫu Error

```html
<div class="notice danger" role="alert">
  <b>Điểm phải trong khoảng 0 – 10.</b>
  Vui lòng nhập lại trước khi lưu.
</div>
```

Error toàn trang:

```html
<section class="empty">
  <div class="empty-ic">[Bo]</div>
  <h1>Không tìm thấy trang</h1>
  <p class="small muted">Đường dẫn có thể đã thay đổi hoặc không tồn tại.</p>
  <a class="btn btn-primary" href="index.html">Về trang chủ</a>
</section>
```

Quy tắc:

- Không làm mất dữ liệu người dùng đã nhập.
- Dùng `role="alert"` cho lỗi submit quan trọng.
- Lỗi phải nêu cách khắc phục; “Có lỗi xảy ra” là chưa đủ.
- Không hiển thị stack trace hoặc thông tin kỹ thuật nhạy cảm.

## 6. Pending / Success / Rejected

| Tình huống | Nhãn ngắn | Nội dung giải thích | CTA |
| --- | --- | --- | --- |
| Tài khoản mới | Chờ duyệt | Quản trị viên sẽ phê duyệt | Về đăng nhập |
| Bài tự luận đã nộp | Chờ chấm | Giảng viên sẽ chấm và phản hồi | Xem tiến độ |
| Đã chấm | Đã chấm | Điểm chính thức và nhận xét | Xem lại bài |
| Tài khoản bị từ chối | Bị từ chối | Tài khoản chưa được phê duyệt | Liên hệ quản trị |
| Tài khoản bị khoá | Đã khoá | Không thể đăng nhập | Liên hệ quản trị |
| Lưu thành công | Đã lưu | Nội dung đã được cập nhật | Không cần |

Success không nên hiển thị cùng lúc hai toast, một banner xanh và một dialog cho cùng hành động.

## 7. Confirm / destructive

Bắt buộc xác nhận:

- Xoá bài giảng, khóa học, bài tập, đề, câu hỏi.
- Reset toàn bộ dữ liệu.
- Import JSON thay thế dữ liệu hiện tại.
- Huỷ bài làm đề đang làm.
- Mở lại bài đã chấm.

Nội dung confirm gồm: tên đối tượng, hậu quả, không thể hoàn tác nếu đúng, nút “Huỷ” và nút “Xác nhận”. Không dùng màu đỏ làm tín hiệu duy nhất.

## 8. Trạng thái học tập đặc thù

| Trạng thái | Hiển thị |
| --- | --- |
| Chưa trả lời | Dấu “–”, nhãn “Chưa chọn” |
| Trả lời đúng | Dấu ✓ xanh + text |
| Trả lời sai | Dấu ✗ đỏ + đáp án đúng |
| Đã gắn cờ | Cờ + số câu flagged |
| Hết giờ | Banner vàng + tự nộp |
| Có nháp | “Khôi phục bài làm đã lưu” |
| Suy biến | “Ma trận không nghịch đảo được” |
| Vô số nghiệm | Liệt kê ẩn tự do |
| Vô nghiệm | Rank A ≠ rank A\|b |
| Canvas dừng | Nút có `aria-pressed=true` |
| Reduced motion | Animation tắt, banner vẽ tĩnh |

## 9. Bộ ảnh trạng thái

`docs/state-board.html` là bảng mẫu trực quan gồm: loading skeleton, empty, inline error, pending, success, disabled, confirm, cancelled, exam timeout. Dùng ảnh `assets/mockups/states/state-board-desktop.png` để đưa vào Canvas/Figma.

## 10. Checklist nghiệm thu trạng thái

- [ ] Mọi màn hình có default và empty/error phù hợp.
- [ ] Loading không làm nhảy layout.
- [ ] Nút submit bị khoá khi đang gửi.
- [ ] Dữ liệu form không mất khi validate lỗi.
- [ ] Empty khác error cả chữ và màu.
- [ ] Pending không bị trình bày như thành công.
- [ ] Thao tác huỷ/xoá có xác nhận.
- [ ] Trạng thái màu có kèm chữ/icon.
- [ ] Screen reader nhận được error/success phù hợp.
- [ ] Reduced motion không giữ animation trạng thái.
