# Báo cáo sử dụng AI — VectorSpace (CSE122)

Tài liệu công bố minh bạch việc sử dụng công cụ AI trong quá trình xây dựng website **VectorSpace**. Nhóm xác nhận chịu hoàn toàn trách nhiệm về nội dung, tính đúng đắn toán học và chất lượng sản phẩm cuối.

1. Công cụ đã dùng

| Công cụ | Vai trò |
| Qoder Desktop (AI coding agent) | Sinh mã HTML/CSS/JS, gợi ý cấu trúc, soạn dữ liệu mẫu, hỗ trợ kiểm thử |
| Chrome headless + DevTools Protocol | Chạy kiểm thử tự động trên từng trang |

Không sử dụng AI để tạo hình ảnh, video hay nội dung quảng cáo bên ngoài. Toàn bộ icon, mascot và nhân vật Shin–Kazama–Nene–Bo–Bút Chì là SVG nội tuyến do mã sinh ra; chuyển động được điều khiển bằng CSS và JavaScript canvas.

2. Phạm vi AI hỗ trợ

| Hạng mục | Mức hỗ trợ | Mô tả |

| Khung giao diện, design system (`css/style.css`) | Cao | AI sinh mã CSS/HTML ban đầu theo mô tả. Nhóm chỉnh màu, khoảng cách, breakpoint |
| Dữ liệu mock (`js/data.js`) | Cao | AI soạn người dùng, khóa học, bài giảng, câu hỏi. Nhóm kiểm tra nội dung toán và trạng thái |
| API localStorage (`js/api.js`) | Cao | AI viết CRUD/phiên đăng nhập. Nhóm quyết định khóa lưu trữ và luồng phân quyền |
| Engine ma trận từng bước (`js/matrix.js`) | Trung bình | AI đề xuất thuật toán Gauss/det/nghịch đảo. Nhóm đối chiếu kết quả với tính tay |
| Engine 3D/2D (`js/gl3d.js`, `js/sim2d.js`) | Trung bình | AI viết vòng lặp render và phép chiếu. Nhóm chỉnh góc nhìn, preset mô phỏng, hiệu năng |
| Trang nghiệp vụ | Cao | AI sinh phần lớn mã theo đặc tả từng màn hình. Nhóm rà soát luồng và sửa lỗi biên |
| Câu hỏi tự luận, đáp án mẫu | Trung bình | AI gợi ý đề và lời giải. Nhóm kiểm tra lại từng bước giải và chỉnh số liệu |
| Kiểm thử | Trung bình | AI viết kịch bản kiểm thử tự động. Nhóm xác nhận hành vi đúng nghiệp vụ |

3. Quy trình làm việc với AI

1. **Đặc tả trước, sinh mã sau.** Nhóm chốt danh sách màn hình, luồng vai trò và trạng thái cần có (tải/rỗng/lỗi/…) trong `docs/screen-list.md`, rồi mới yêu cầu AI sinh mã.
2. **Chia nhỏ theo trang.** Mỗi lần chỉ yêu cầu một trang hoặc một module để dễ rà soát.
3. **Kiểm thử sau mỗi thay đổi.** Chạy Chrome headless kiểm tra: trang nạp không lỗi JS, phân quyền chuyển hướng đúng, luồng CRUD hoạt động, responsive 500–1440px.
4. **Sửa lỗi có đối chứng.** Khi phát hiện lỗi (tràn header ở 1280px, hero mất lề mobile, bài nộp "đã huỷ" chưa được xử lý ở trang chấm), nhóm mô tả lại hiện tượng và yêu cầu AI sửa, sau đó chạy lại kịch bản kiểm thử để xác nhận.

 Ví dụ prompt tiêu biểu

- "Tạo trang `admin-courses.html` cho quản trị viên: danh sách khóa học dạng thẻ, mỗi thẻ có chương sắp xếp được, thêm/sửa/xoá khóa và chương, xoá khóa thì xoá luôn chương và bài giảng, có xác nhận trước khi xoá."
- "Viết hàm Gauss–Jordan trả về từng bước biến đổi để hiển thị, dùng phân số chính xác, không dùng số thực."
- "Thêm nút Huỷ bài trong trang làm bài kiểm tra: xác nhận, xoá bản nháp trong sessionStorage, lưu bài nộp trạng thái `cancelled`, hiển thị badge 'Đã huỷ' ở trang tiến độ và trang chấm."

4. Phần nhóm tự kiểm chứng / tự viết

- **Nội dung toán:** mọi định nghĩa, ví dụ, đáp án tự luận đều được nhóm tính tay hoặc đối chiếu giáo trình; AI chỉ là bản nháp.
- **Nghiệp vụ:** phân quyền, luồng duyệt tài khoản, luồng nộp–chấm–mở lại, quy tắc xoá cascade do nhóm quyết định.
- **Giao diện:** nhóm điều chỉnh bảng màu, kiểu chữ, khoảng cách và kiểm tra trực quan trên desktop/mobile.
- **Kiểm thử:** kiểm thử và tiêu chí đạt do nhóm đặt ra, AI hỗ trợ viết mã chạy kịch bản.

5. Hạn chế và lưu ý

- Mã do AI sinh có thể sai tinh tế (ví dụ min/max điểm, trạng thái biên); nhóm đã bổ sung kiểm thử cho các trường hợp này.
- Dữ liệu là **mock**, không có backend thật; mật khẩu lưu dạng văn bản thuần chỉ phục vụ demo, **không dùng cho môi trường thật**.
- Nội dung do AI gợi ý luôn được kiểm tra lại, nhóm không nộp nội dung mà chưa rà soát.

6. Cam kết

Nhóm không dùng AI để làm hộ phần trình bày hiểu biết cá nhân trong báo cáo, và sẵn sàng giải thích từng đoạn mã khi được hỏi.
