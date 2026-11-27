# Phân công nhóm — VectorSpace

**Phiên bản:** v1.0 · 27/11/2026  
**Cách dùng:** thay `[Họ tên]`, `[MSSV]` và `[Vai trò]` bằng thông tin thật. Một thành viên có thể đảm nhiệm nhiều vai trò nếu nhóm có ít người.

## 1. Thông tin nhóm

| Hạng mục | Nội dung |
| --- | --- |
| Tên nhóm | `[Tên nhóm]` |
| Lớp / môn học | `[Lớp]` · Đại số tuyến tính CSE122 |
| Nhóm trưởng | `[Họ tên] · [MSSV]` |
| Thành viên 1 | `[Họ tên] · [MSSV] · [Vai trò]` |
| Thành viên 2 | `[Họ tên] · [MSSV] · [Vai trò]` |
| Thành viên 3 | `[Họ tên] · [MSSV] · [Vai trò]` |
| Thành viên khác | `[Họ tên] · [MSSV] · [Vai trò]` |
| Khoảng thời gian thực hiện | `[Ngày bắt đầu] — [Ngày bàn giao]` |

## 2. Vai trò chính

| Vai trò | Người phụ trách | Trách nhiệm chính |
| --- | --- | --- |
| Nhóm trưởng / điều phối | `[Họ tên]` | Chốt phạm vi, chia việc, theo dõi tiến độ, tổng hợp tài liệu và kiểm tra bản bàn giao cuối |
| Thiết kế UI/UX | `[Họ tên]` | Design system, màu sắc, nhân vật, layout 12 cột, responsive, dark mode và Canvas |
| Frontend lõi | `[Họ tên]` | Header/footer, routing, session, dữ liệu mẫu, trang công khai và xác thực |
| Công cụ học tập | `[Họ tên]` | Lab 2D/3D, máy tính ma trận, đề thi, tự luận, flashcards, Q&A và Tháp giải đố |
| Chức năng vai trò | `[Họ tên]` | Sinh viên, giảng viên, quản trị, hồ sơ, cài đặt và thông báo |
| Kiểm thử / bàn giao | `[Họ tên]` | Kiểm tra chức năng, quyền, responsive, accessibility, tài liệu và đóng gói |

## 3. Nguyên tắc phối hợp

1. Mọi thay đổi phải bám theo cấu trúc hiện có; không tạo nhánh tính năng ngoài phạm vi.
2. Dùng biến CSS và component chung, không hard-code màu hoặc bố cục riêng từng trang.
3. Người sửa `js/data.js` phải thông báo cho toàn nhóm vì dữ liệu ảnh hưởng nhiều màn hình.
4. Không ghi đè tệp đang được thành viên khác sửa; trao đổi trước khi thay đổi vùng mã dùng chung.
5. Mỗi tính năng phải kèm self-test và cập nhật tài liệu liên quan.
6. Thêm thay đổi cấu trúc trang thì cập nhật `docs/screen-list.md`, `docs/sitemap.md` và Canvas.
7. Bàn giao phải kiểm tra cả khách, sinh viên, giảng viên và quản trị viên.
8. Nút vô hiệu hóa phải có lý do rõ ràng; lỗi không chỉ báo bằng màu.

## 4. Phân công theo nhóm màn hình

| Màn hình | Nội dung | Phụ trách chính | Hỗ trợ / review |
| --- | --- | --- | --- |
| VS-01 | Trang chủ, hero 3D, nhân vật, khóa nổi bật | `[Họ tên]` | `[Họ tên]` |
| VS-02 | Khóa học, tìm kiếm, lọc, accordion | `[Họ tên]` | `[Họ tên]` |
| VS-03 | Lab 3D / 2D, preset, xoay, zoom | `[Họ tên]` | `[Họ tên]` |
| VS-04 | Bài giảng, mô phỏng, hoàn thành | `[Họ tên]` | `[Họ tên]` |
| VS-05 | Máy tính ma trận, Gauss, det, inverse, solve | `[Họ tên]` | `[Họ tên]` |
| VS-06 | Đề kiểm tra, đồng hồ, nháp, nộp, kết quả | `[Họ tên]` | `[Họ tên]` |
| VS-07 | Tự luận, nháp, gợi ý, nộp bài | `[Họ tên]` | `[Họ tên]` |
| VS-08 | Flashcards, lật thẻ, phím Space | `[Họ tên]` | `[Họ tên]` |
| VS-09 | Hỏi đáp, vote, trả lời, đáp án hay nhất | `[Họ tên]` | `[Họ tên]` |
| VS-10 | Đăng nhập, demo, chuyển hướng theo vai trò | `[Họ tên]` | `[Họ tên]` |
| VS-11 | Đăng ký, kiểm tra trùng, tạo tài khoản chờ duyệt | `[Họ tên]` | `[Họ tên]` |
| VS-12 | Quên mật khẩu, thông báo trung lập | `[Họ tên]` | `[Họ tên]` |
| VS-13 | Trang thiếu quyền | `[Họ tên]` | `[Họ tên]` |
| VS-14 | Trang không tìm thấy | `[Họ tên]` | `[Họ tên]` |
| VS-15 | Tiến độ sinh viên, KPI, biểu đồ, lịch sử | `[Họ tên]` | `[Họ tên]` |
| VS-16 | Soạn bài giảng, nháp/xuất bản | `[Họ tên]` | `[Họ tên]` |
| VS-17 | Quản lý bài tập và ngân hàng đề | `[Họ tên]` | `[Họ tên]` |
| VS-18 | Chấm bài, nhận xét, mở lại, huỷ | `[Họ tên]` | `[Họ tên]` |
| VS-19 | Thống kê lớp | `[Họ tên]` | `[Họ tên]` |
| VS-20 | Quản lý người dùng | `[Họ tên]` | `[Họ tên]` |
| VS-21 | Quản lý khóa học và chương | `[Họ tên]` | `[Họ tên]` |
| VS-22 | Dashboard và cấu hình hệ thống | `[Họ tên]` | `[Họ tên]` |
| VS-23 | Hồ sơ cá nhân | `[Họ tên]` | `[Họ tên]` |
| VS-24 | Cài đặt và sao lưu JSON | `[Họ tên]` | `[Họ tên]` |
| VS-25 | Thông báo | `[Họ tên]` | `[Họ tên]` |
| VS-26 | Tháp giải đố và mở tầng | `[Họ tên]` | `[Họ tên]` |

## 5. Phân công theo hạng mục kỹ thuật

| Hạng mục | Phụ trách | Việc cần hoàn thành |
| --- | --- | --- |
| Design system | `[Họ tên]` | Màu, typography, spacing, radius, focus, dark mode |
| Layout 12 cột | `[Họ tên]` | Grid desktop/tablet/mobile, gutter 18, margin 22 |
| Header/footer | `[Họ tên]` | Nav theo vai trò, mobile menu, chuông, tài khoản |
| Session và phân quyền | `[Họ tên]` | `data-auth`, `next`, 403, kiểm tra lúc ghi dữ liệu |
| Dữ liệu mẫu | `[Họ tên]` | Collection, ID liên kết, reset, backup |
| Mô phỏng 2D/3D | `[Họ tên]` | Canvas/WebGL, fallback, preset, tương tác |
| Máy tính ma trận | `[Họ tên]` | Fraction, Gauss, hạng, det, inverse, solve |
| Trạng thái giao diện | `[Họ tên]` | Loading, empty, error, disabled, success, pending |
| Accessibility | `[Họ tên]` | Focus, label, aria, keyboard, reduced motion |
| Tài liệu thiết kế | `[Họ tên]` | Sitemap, flow, screen list, wireframe, CSV, Canvas |
| Kiểm thử | `[Họ tên]` | Ma trận vai trò × màn hình × viewport |
| Đóng gói | `[Họ tên]` | HTML độc lập, ZIP, hướng dẫn mở bằng VS Code |

## 6. Trách nhiệm theo vai trò người dùng

### Khách

- Phụ trách kiểm tra mọi trang công khai không cần đăng nhập.
- Xác nhận thao tác ghi dữ liệu đều yêu cầu đăng nhập đúng lúc.
- Kiểm tra empty state khi tìm kiếm không có kết quả hoặc ID không tồn tại.

### Sinh viên

- Kiểm tra đăng nhập, hoàn thành bài, làm đề, nộp tự luận và lưu tiến độ.
- Xác nhận bài nháp và kết quả không bị mất khi tải lại trang.
- Kiểm tra hồ sơ, cài đặt, thông báo và xuất/nhập JSON.

### Giảng viên

- Kiểm tra soạn bài, xuất bản, quản lý câu hỏi và giao bài.
- Chấm thử bài trắc nghiệm và tự luận.
- Xác nhận mở lại bài, huỷ bài và thống kê cập nhật đúng.

### Quản trị viên

- Kiểm tra duyệt/từ chối, khoá/mở khoá và tạo người dùng.
- Kiểm tra CRUD khóa/chương, sắp xếp, lưu trữ và xoá cascade.
- Xác nhận không thể tự xoá tài khoản đang đăng nhập; reset dữ liệu phải xác nhận.

## 7. Quy trình bàn giao một tính năng

1. **Nhận việc:** xác định màn hình `VS-xx`, tệp cần sửa và tiêu chí hoàn thành.
2. **Thiết kế trước:** kiểm tra component, trạng thái và hành vi trong Canvas.
3. **Triển khai:** sửa HTML/CSS/JS theo cấu trúc hiện có.
4. **Self-test:** chạy tài khoản phù hợp và kiểm tra ít nhất desktop/mobile.
5. **Rà soát:** focus, label, chữ tối, disabled, empty và lỗi.
6. **Cập nhật tài liệu:** đổi `screen-list`, `sitemap`, `user-flows` nếu hành vi thay đổi.
7. **Bàn giao:** ghi tệp đã đổi, kết quả kiểm thử và việc còn lại.

## 8. Ma trận kiểm thử tối thiểu

| Hạng mục | Kiểm tra | Người thực hiện |
| --- | --- | --- |
| Khách | Mở các trang công khai, lọc, tìm kiếm, học thử | `[Họ tên]` |
| Sinh viên | Đăng nhập, hoàn thành bài, làm đề, nộp bài, xem tiến độ | `[Họ tên]` |
| Giảng viên | Soạn bài, giao bài, chấm điểm, thống kê | `[Họ tên]` |
| Quản trị | Quản lý user/course, duyệt, reset, backup | `[Họ tên]` |
| Desktop 1440px | Không tràn ngang, đủ nội dung, hover/focus | `[Họ tên]` |
| Tablet 768px | Grid và menu đúng, bảng cuộn trong khung | `[Họ tên]` |
| Mobile 390px | Không tràn ngang, chạm được, thứ tự nội dung hợp lý | `[Họ tên]` |
| Dark mode | Chữ, nền, border, form và biểu đồ đọc được | `[Họ tên]` |
| Keyboard | Tab, Enter, Space, Esc và focus quay lại | `[Họ tên]` |
| JSON | Xuất, nhập sai tệp, nhập đúng, xác nhận ghi đè | `[Họ tên]` |

## 9. Checklist bàn giao cuối

- [ ] Đủ 26 màn hình và 14 luồng người dùng.
- [ ] Mỗi màn hình có trạng thái mặc định và ít nhất một trạng thái biên.
- [ ] Cả bốn vai trò đăng nhập và truy cập đúng khu vực.
- [ ] Không còn lỗi JavaScript trên luồng chính.
- [ ] Responsive 390/768/1440px không tràn ngang.
- [ ] Dark mode không có chữ mất tương phản.
- [ ] Nút vô hiệu hóa có thông điệp và điều kiện mở.
- [ ] Có hướng dẫn chạy bằng VS Code và Live Server.
- [ ] Có bản Canvas/HTML gửi được cho người khác.
- [ ] Tài liệu phân công đã điền đủ tên và người phụ trách.

## 10. Tài liệu liên quan

- [Đề xuất dự án](project-proposal.md)
- [Bảng kiểm kê màn hình](screen-list.md)
- [Sơ đồ trang](sitemap.md)
- [Luồng người dùng](user-flows.md)
- [Hướng dẫn Figma/Canvas](figma-canvas-guide.md)
