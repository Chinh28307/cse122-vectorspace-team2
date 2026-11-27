# Bảng kiểm kê màn hình — VectorSpace

Phiên bản bàn giao: **v1.1 · 26/11/2026**. Nguồn sự thật: 25 tệp HTML trong thư mục gốc `vectorspace/`. Mã màn hình `VS-xx` được dùng nhất quán cho Figma, Canvas và tài liệu kiểm thử.

## 1. Quy ước kiểm kê

| Ký hiệu | Ý nghĩa |
| --- | --- |
| `C` | Công khai; thao tác ghi dữ liệu có thể yêu cầu đăng nhập |
| `SV` | Sinh viên đã đăng nhập |
| `GV` | Giảng viên hoặc quản trị viên |
| `AD` | Quản trị viên |
| `ALL` | Mọi vai trò; trang lỗi/hệ thống |
| `LOGIN` | Đã đăng nhập, kiểm tra bằng JavaScript khi nạp trang |

Bảng trạng thái dùng các ký hiệu: **L** đang tải, **E** rỗng, **ERR** lỗi, **D** vô hiệu hoá, **P** đang chờ, **R** bị từ chối, **OK** hoàn thành/thành công, **X** đã huỷ, **—** không áp dụng.

## 2. Nhóm Khách / Công khai

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-01 | Trang chủ | `index.html` | C | Hero + lab 3D thu nhỏ, số liệu, 5 nhân vật, 3 cách học, ứng dụng, khóa nổi bật, Q&A, tài khoản demo | Hero canvas, crew card, course card, Q&A preview; E nếu danh sách trống; ERR toàn cục |
| VS-02 | Khóa học | `courses.html` | C | Tìm kiếm, lọc trạng thái, thẻ khóa, chương và bài giảng, tiến độ | Search, filter, card, accordion; E không có kết quả |
| VS-03 | Phòng lab 3D | `vector-visual.html` | C | 2 không gian: vector/biến đổi 2×2 và thí nghiệm 3×3; xoay, zoom, preset, diện tích/thể tích | Canvas, toolbar, parameter panel, formula; L nạp engine; ERR dữ liệu không hợp lệ |
| VS-04 | Bài giảng | `lesson-view.html?id=` | C; ghi tiến độ cần SV | Mục tiêu, nội dung HTML, mô phỏng nhúng, bài trước/sau, đánh dấu hoàn thành | Article, simulation, progress CTA; E bài không tồn tại; ERR bài bị lỗi |
| VS-05 | Máy tính ma trận | `matrix-practice.html` | C | Nhập phân số, Gauss từng bước, hạng, det, nghịch đảo, giải hệ Ax = b | Matrix input, operation tabs, step timeline; ERR từng ô; L khi tính; D thao tác không hợp lệ |
| VS-06 | Làm đề kiểm tra | `exam-taking.html` | C; lưu kết quả cần SV | Giới thiệu, đồng hồ, câu hỏi, bảng trả lời, nộp, huỷ, khôi phục nháp, kết quả | Intro, timer, question card, palette, result; L/P/ERR/D/OK/X |
| VS-07 | Tự luận luyện câu khó | `essay-practice.html` | C; nộp cần SV | 8 câu tự luận, 3 mức độ, nháp, gợi ý, đáp án mẫu, nộp bài | Filter, prompt, editor, solution; L/P/ERR/D |
| VS-08 | Flashcards | `flashcards.html` | C | 14 thẻ, lật thẻ, đánh dấu nhớ/ôn, lọc chủ đề, phím Space | Flashcard, filter, progress; E bộ lọc rỗng |
| VS-09 | Hỏi đáp | `qa.html`, `qa.html#/id` | C; hỏi/trả lời cần login | Danh sách, tìm kiếm, tag, chi tiết, vote, trả lời, chọn đáp án hay nhất | Q&A item, answer, composer; E chưa có câu hỏi; ERR bài bị xoá |
| VS-10 | Đăng nhập | `login.html?next=&as=` | C | Email/mật khẩu, ghi nhớ, quên mật khẩu, tài khoản demo, chuyển hướng theo vai trò | Auth split, field, demo account; L nút; ERR sai khoá/chờ duyệt/bị từ chối |
| VS-11 | Đăng ký | `register.html` | C | Tạo tài khoản SV/GV, kiểm tra trùng, đồng ý điều khoản, chờ duyệt | Auth split, field row, select, checkbox; L/P/ERR/OK |
| VS-12 | Quên mật khẩu | `forgot-password.html` | C | Nhập email, gửi liên kết giả lập, xác nhận | Auth split, field, success state; L/ERR/OK |
| VS-13 | 403 — thiếu quyền | `403.html?need=` | ALL | Thông báo vai trò cần thiết, về trang chủ, đổi tài khoản | Error page, mascot, notice; R |
| VS-14 | 404 — không tìm thấy | `404.html` | ALL | Thông báo đường dẫn không tồn tại, CTA khóa học/hỏi đáp | Error page, mascot, formula; ERR |

## 3. Nhóm Sinh viên

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-15 | Tiến độ của tôi | `my-progress.html` | SV | 4 KPI, biểu đồ điểm, tiến độ bài giảng, lịch sử nộp và phản hồi | KPI, chart, progress, filter, table; L/E/OK/P/X |

## 4. Nhóm Giảng viên / Quản trị

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-16 | Soạn bài giảng | `lesson-editor.html` | GV | CRUD bài giảng, chương, nháp/xuất bản, mô phỏng, xem trước | Split editor, form, preview, dialog; L/E/ERR/D/OK/P |
| VS-17 | Bài tập & ngân hàng đề | `assignment-manager.html` | GV | CRUD bài tập/đề, trạng thái mở/đóng, câu hỏi MCQ/tự luận | Tabs, form, question editor, list; L/E/ERR/D/OK |
| VS-18 | Chấm bài & phản hồi | `grading.html` | GV | Hàng chờ, tìm kiếm/lọc, điểm gợi ý, nhận xét, mở lại, bài huỷ | Filter, table, detail panel, score input; L/E/ERR/D/OK/P/X |
| VS-19 | Thống kê lớp học | `class-stats.html` | GV | KPI lớp, phổ điểm, điểm trung bình theo bài, tiến độ sinh viên, câu hỏi khó nhất | KPI, chart, table; L/E/ERR |

## 5. Nhóm Quản trị viên

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-20 | Quản lý tài khoản | `admin-users.html` | AD | Duyệt/từ chối, khoá/mở, tạo/xoá tài khoản, lọc vai trò/trạng thái | Filter, table, dialog, confirm; L/E/ERR/D/OK/P/R |
| VS-21 | Khóa học & chương | `admin-courses.html` | AD | CRUD khóa/chương, sắp xếp, lưu trữ, xoá cascade | Tabs, card list, reorder, dialog; L/E/ERR/D/OK |
| VS-22 | Tổng quan hệ thống | `admin-dashboard.html` | AD | KPI toàn hệ thống, biểu đồ vai trò/bài nộp, nhật ký, công tắc hệ thống, reset dữ liệu | KPI, chart, activity, switch, danger action; L/E/ERR/D/OK |

## 6. Nhóm dùng chung

| ID | Màn hình | File | Quyền | Nội dung chính | Component / trạng thái bắt buộc |
| --- | --- | --- | --- | --- | --- |
| VS-23 | Hồ sơ cá nhân | `profile.html` | LOGIN | Xem/sửa họ tên, email, tiểu sử, đổi mật khẩu | Profile header, form, avatar; L/E/ERR/OK |
| VS-24 | Cài đặt | `settings.html` | LOGIN | Theme, giảm chuyển động, thông báo, xuất/nhập JSON, reset, đăng xuất | Settings row, switch, segmented, backup status; L/E/ERR/D/OK |
| VS-25 | Thông báo | `notifications.html` | LOGIN | Danh sách, lọc loại, đánh dấu đã đọc/tất cả, badge chuông | Filter, notification item; L/E/OK |

## 7. Ma trận trạng thái theo màn hình

| ID | L | E | ERR | D | P | R | OK | X | Ghi chú triển khai |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VS-01 | — | C | C | — | — | — | — | — | Dữ liệu mock nạp đồng bộ; lỗi JS toàn cục |
| VS-02 | — | C | C | — | — | — | — | — | Empty khi tìm/lọc không có kết quả |
| VS-03 | C | — | C | C | — | — | — | — | Lỗi ma trận/kích thước hiển thị inline |
| VS-04 | C | C | C | C | — | — | C | — | Đánh dấu hoàn thành chỉ khi đăng nhập |
| VS-05 | C | — | C | C | — | — | C | — | Sai dữ liệu từng ô, ma trận suy biến |
| VS-06 | C | C | C | C | C | — | C | C | Có intro, nháp, nộp, huỷ và kết quả |
| VS-07 | C | C | C | C | C | — | C | — | Nháp localStorage; nộp chờ chấm |
| VS-08 | — | C | — | C | — | — | C | — | Nhớ/ôn được lưu theo tài khoản |
| VS-09 | — | C | C | C | — | — | C | — | Câu hỏi không tồn tại dùng empty 404 |
| VS-10 | C | — | C | C | C | C | C | — | Nút loading và lỗi tài khoản |
| VS-11 | C | — | C | D | C | — | C | — | Thành công = tạo tài khoản chờ duyệt |
| VS-12 | C | — | C | D | — | — | C | — | Không tiết lộ email không tồn tại |
| VS-13 | — | — | C | — | — | C | — | — | Trạng thái bị từ chối quyền |
| VS-14 | — | — | C | — | — | — | — | — | Trang không tồn tại |
| VS-15 | C | C | C | — | C | — | C | C | Biểu đồ rỗng và lịch sử rỗng riêng |
| VS-16 | C | C | C | C | C | — | C | — | Nháp/xuất bản |
| VS-17 | C | C | C | C | C | — | C | — | Câu hỏi/đề mở hoặc đóng |
| VS-18 | C | C | C | C | C | — | C | C | Lọc mặc định ẩn bài huỷ; bộ lọc “Tất cả” hiện lại |
| VS-19 | C | C | C | — | — | — | — | — | Dữ liệu lớp rỗng |
| VS-20 | C | C | C | C | C | C | C | — | Không cho tự xoá tài khoản đang đăng nhập |
| VS-21 | C | C | C | C | — | — | C | — | Xoá khóa cascade chương/bài |
| VS-22 | C | C | C | C | — | — | C | — | Reset dữ liệu cần xác nhận |
| VS-23 | C | C | C | D | — | — | C | — | Guest thấy empty “Bạn chưa đăng nhập” |
| VS-24 | C | C | C | D | C | — | C | — | Nhập JSON: kiểm tra → xác nhận → lưu → đăng nhập lại |
| VS-25 | C | C | C | — | — | — | C | — | Guest thấy empty “Cần đăng nhập” |

## 8. Checklist bàn giao mỗi frame

- [ ] Đúng mã `VS-xx`, tên frame và route.
- [ ] Có trạng thái mặc định và ít nhất một trạng thái biên.
- [ ] Header thể hiện đúng vai trò; nav active đúng mục.
- [ ] Banner có nhân vật, nút pause và bản tĩnh khi giảm chuyển động.
- [ ] Nội dung dài, tên dài, số lớn và bảng nhiều cột không làm vỡ layout.
- [ ] 390px không tràn ngang; bảng cuộn trong `.table-wrap`.
- [ ] Focus visible, nhãn trường, thông báo lỗi không chỉ dựa vào màu.
- [ ] Light/dark đều kiểm tra; màu chữ đạt độ tương phản sử dụng.
- [ ] Trạng thái nút loading/disabled có thông điệp rõ ràng.
- [ ] Ảnh chụp mockup được đặt tên theo quy ước trong `design-handoff.md`.

Tài liệu liên quan: [Sơ đồ trang](sitemap.md) · [Luồng người dùng](user-flows.md) · [Wireframe](wireframes.md) · [Component](components.md) · [Trạng thái](states.md) · [Figma/Canvas](figma-canvas-guide.md).
