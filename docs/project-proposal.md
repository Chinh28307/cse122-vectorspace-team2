# Đề xuất dự án VectorSpace

**Môn học:** Đại số tuyến tính · CSE122  
**Phiên bản tài liệu:** v1.0 · 27/11/2026  
**Sản phẩm:** Website hỗ trợ học và giảng dạy Đại số tuyến tính bằng hình ảnh, mô phỏng và bài tập tương tác.

 1. Tóm tắt dự án

VectorSpace là một website tĩnh đa trang, được xây dựng bằng HTML, CSS và JavaScript thuần. Sản phẩm biến các khái niệm trừu tượng như vector, ma trận, định thức, hạng và phép biến đổi thành hình ảnh có thể quan sát, thao tác và kiểm tra ngay trên trình duyệt.

Website phục vụ bốn nhóm người dùng: **Khách, Sinh viên, Giảng viên và Quản trị viên**. Người chưa đăng nhập có thể học thử; người đã đăng nhập có thêm các chức năng lưu tiến độ, soạn bài, chấm bài và quản trị hệ thống.

Bản hiện tại gồm **26 màn hình, 14 luồng người dùng, 28 component, 20 trạng thái giao diện và hệ thống bố cục 12 cột** responsive.

2. Bối cảnh và vấn đề

Đại số tuyến tính có nhiều khái niệm khó hình dung nếu chỉ tiếp cận bằng công thức. Người học có thể hiểu từng bước tính toán nhưng chưa nhận ra mối liên hệ giữa:

- Vector và điểm trong không gian.
- Ma trận và phép biến đổi.
- Định thức và sự thay đổi diện tích hoặc thể tích.
- Hạng của ma trận và số nghiệm của hệ phương trình.
- Bài học, bài tập và tiến độ học tập thực tế.

Ngoài ra, giảng viên cần một công cụ để soạn nội dung, giao bài, chấm điểm và theo dõi lớp. Quản trị viên cần quản lý tài khoản, khóa học và dữ liệu mẫu. VectorSpace tập hợp các nhu cầu này trong cùng một giao diện nhất quán.

 3. Mục tiêu

# 3.1. Mục tiêu giáo dục

- Giúp người học nhìn thấy hình ảnh trước khi đọc công thức.
- Cung cấp phép biến đổi 2D/3D có thể kéo, xoay, phóng to và đặt lại.
- Giải thích phép tính ma trận từng bước thay vì chỉ đưa ra kết quả cuối.
- Kết hợp bài giảng, flashcards, tự luận, đề kiểm tra và trò chơi giải đố để tạo nhiều cách học.
- Hiển thị tiến độ và phản hồi để người học biết mình cần ôn phần nào.

# 3.2. Mục tiêu sản phẩm

- Xây dựng website chạy trực tiếp bằng VS Code và trình duyệt, không cần framework hay bundler.
- Phân quyền rõ ràng theo vai trò.
- Giữ giao diện nhất quán trên desktop, tablet và mobile.
- Có đầy đủ trạng thái tải, rỗng, lỗi, chờ, thành công và vô hiệu hóa.
- Hỗ trợ xuất/nhập dữ liệu JSON để sao lưu và khôi phục dữ liệu mẫu.
- Bàn giao thiết kế bằng Canvas, tài liệu, bảng CSV và ảnh mockup.

4. Người dùng mục tiêu

| Vai trò | Nhu cầu chính | Kết quả mong đợi |

| Khách | Khám phá nội dung và học thử không cần tài khoản | Xem bài, dùng lab 3D, máy tính ma trận, flashcards, hỏi đáp và Tháp giải đố |

| Sinh viên | Học có hệ thống, luyện tập và theo dõi tiến độ | Hoàn thành bài, làm đề, nộp tự luận, xem điểm và phản hồi |

| Giảng viên | Soạn nội dung, giao bài, chấm điểm và thống kê | Quản lý bài giảng, đề kiểm tra, bài nộp và kết quả lớp |

| Quản trị viên | Quản lý tài khoản, khóa học và dữ liệu | Duyệt tài khoản, cấu hình nội dung, xem dashboard và đặt lại dữ liệu |

5. Phạm vi sản phẩm

# 5.1. Trong phạm vi

- Trang chủ với banner giáo dục, nhân vật hoạt hình và mô phỏng 3D.
- Danh sách khóa học, chương và bài giảng.
- Phòng lab vector 2D/3D.
- Máy tính ma trận từng bước: Gauss, hạng, định thức, nghịch đảo và giải hệ.
- Đề kiểm tra trắc nghiệm, đồng hồ, bảng câu hỏi, lưu nháp và kết quả.
- Bài tập tự luận, gợi ý, đáp án mẫu và nộp bài.
- Flashcards và hỏi đáp.
- Tiến độ học tập, biểu đồ và lịch sử nộp.
- Tháp giải đố với các tầng mở theo tiến độ.
- Chức năng giảng viên: soạn bài, quản lý bài tập, chấm bài và thống kê.
- Chức năng quản trị: người dùng, khóa học, dashboard và cấu hình hệ thống.
- Đăng nhập, đăng ký, quên mật khẩu, hồ sơ, cài đặt và thông báo.
- Trang 403/404 và các trạng thái giao diện.
- Xuất/nhập JSON, giao diện sáng/tối và giảm chuyển động.
- Bộ tài liệu bàn giao thiết kế và kiểm thử.

# 5.2. Ngoài phạm vi

- Backend thật và cơ sở dữ liệu trên máy chủ.
- Gửi email thật cho chức năng quên mật khẩu.
- Thanh toán, chứng chỉ hoặc tích hợp LMS bên thứ ba.
- Chấm bài tự luận hoàn toàn bằng AI.
- Giám sát thi trực tuyến bằng camera hoặc nhận diện sinh viên.
- Triển khai production công khai; dữ liệu hiện tại là dữ liệu mẫu chạy trên trình duyệt.

6. Chức năng theo vai trò

# 6.1. Khách

- Xem trang chủ, khóa học và bài giảng công khai.
- Tương tác với mô phỏng 2D/3D và máy tính ma trận.
- Làm đề trắc nghiệm, luyện tự luận và dùng flashcards.
- Đọc hỏi đáp; đăng nhập khi cần hỏi, trả lời, vote hoặc lưu tiến độ.
- Chơi Tháp giải đố ở chế độ học thử.

# 6.2. Sinh viên

- Kế thừa toàn bộ chức năng học thử.
- Đánh dấu bài đã học và lưu tiến độ.
- Nộp bài, lưu nháp, xem kết quả và nhận xét.
- Quản lý hồ sơ, giao diện, thông báo và sao lưu dữ liệu.

# 6.3. Giảng viên

- Soạn bài giảng ở trạng thái nháp hoặc xuất bản.
- Tạo và chỉnh sửa bài tập, câu hỏi trắc nghiệm và tự luận.
- Mở/đóng đề, giao bài và theo dõi bài nộp.
- Chấm điểm, viết nhận xét và mở lại bài khi cần.
- Xem KPI, phân bố điểm và tiến độ sinh viên.

# 6.4. Quản trị viên

- Duyệt, từ chối, khoá/mở khoá và quản lý tài khoản.
- Quản lý khóa học, chương, thứ tự hiển thị và lưu trữ.
- Xem dashboard, nhật ký hoạt động và cấu hình hệ thống.
- Đặt lại dữ liệu mẫu sau khi xác nhận.

 7. Kiến trúc kỹ thuật

| Thành phần | Công nghệ | Ghi chú |

| Giao diện | HTML5, CSS3 | CSS Grid 12 cột, biến màu, responsive |

| Tương tác | JavaScript ES modules/script cổ điển | Không framework, không bundler |

| Dữ liệu | `localStorage`, `sessionStorage` | Dữ liệu mock và phiên làm bài |

| Mô phỏng 3D | WebGL tự viết | Có fallback Canvas 2D |

| Mô phỏng 2D | Canvas API | Tương tác vector và phép biến đổi |

| Đồ họa nhân vật | SVG inline và tệp SVG | Shin, Bút Chì, Kazama, Nene, Bo |

| Biểu đồ | SVG/Canvas | KPI, phân bố điểm, tiến độ |

| Bàn giao | Markdown, CSV, PNG, `.canvas.tsx` | Tài liệu và thiết kế |

8. Thiết kế và trải nghiệm người dùng

- Bản sắc: xanh ngọc `#0E9F8A`, chàm `#4F46E5`, hồng `#DB2777`, cam `#D97706`.
- Logo: khối lập phương 3D trắng trên nền gradient xanh ngọc–chàm.
- Nhân vật Shin đóng vai trò dẫn đường và giải thích.
- Hệ thống 12 cột dùng chung cho desktop, tablet và mobile.
- Breakpoint chính: `≥1221px`, `≤1220px`, `≤720px`.
- Hero trang chủ chia `6/6`; thẻ nội dung dùng `4/4/4` trên desktop.
- Nút vô hiệu hóa phải trông không khả dụng và nêu rõ lý do cùng điều kiện mở khóa.
- Trạng thái không chỉ phân biệt bằng màu; còn dùng icon, nhãn và văn bản.
- Tôn trọng cài đặt giảm chuyển động của hệ thống.

9. Các sản phẩm bàn giao

| Sản phẩm | Vị trí | Mục đích |

| Website chạy thật | Thư mục gốc `vectorspace/` | Demo toàn bộ chức năng |

| Canvas thiết kế | Tệp `.canvas.tsx` trong thư mục Canvas của Qoder | Xem và chỉnh sửa bản thiết kế tương tác |

| Bản HTML độc lập | `vectorspace-canvas.html` | Gửi và mở Canvas bằng VS Code/trình duyệt |

| Bảng kiểm kê | `docs/screen-list.md`, `docs/tables/screens.csv` | Quản lý màn hình và trạng thái |

| Luồng người dùng | `docs/user-flows.md`, `docs/tables/user-flows.csv` | Mô tả hành trình và nhánh lỗi |

| Wireframe và component | `docs/wireframes.md`, `docs/components.md` | Chuẩn hóa bố cục và thành phần |

| Mockup | `assets/mockups/` | Ảnh desktop, mobile, dark và state board |

10. Kế hoạch triển khai

# Giai đoạn 1 — Khung và dữ liệu

- Dựng design system, header/footer và lưới 12 cột.
- Tạo dữ liệu mẫu, session và lớp lưu trữ chung.
- Hoàn thiện trang chủ, khóa học, bài giảng và xác thực.

# Giai đoạn 2 — Công cụ học tập

- Xây dựng engine 2D/3D và máy tính ma trận.
- Thêm đề kiểm tra, tự luận, flashcards và hỏi đáp.
- Hoàn thiện tiến độ và Tháp giải đố.

### Giai đoạn 3 — Vai trò chuyên sâu

- Hoàn thiện chức năng giảng viên.
- Hoàn thiện chức năng quản trị.
- Bổ sung hồ sơ, cài đặt, thông báo và sao lưu JSON.

# Giai đoạn 4 — Thiết kế và bàn giao

- Dựng Canvas, wireframe, mockup và bảng component.

# Giai đoạn 5 — Kiểm thử và hoàn thiện

- Kiểm tra desktop, tablet và mobile.
- Kiểm tra sáng/tối, bàn phím, focus và trạng thái lỗi.
- Sửa lỗi tràn layout, chữ tối và nút vô hiệu hóa.
- Rà soát nội dung, đường dẫn và dữ liệu mẫu.

11. Tiêu chí thành công

- Đủ 26 màn hình được kiểm kê và liên kết đúng tệp HTML.
- Đủ 14 luồng chính, gồm cả nhánh lỗi và ngoại lệ.
- Bốn vai trò có đúng quyền và đúng điểm vào sau đăng nhập.
- Không có lỗi JavaScript trên các luồng chính.
- Mobile 390px, tablet 768px và desktop 1440px không tràn ngang.
- Giao diện sáng/tối đều đọc được nội dung.
- Trạng thái loading, empty, error, disabled và success có thông điệp rõ ràng.
- Nút và liên kết có thể thao tác bằng bàn phím.
- Xuất/nhập JSON giữ đúng dữ liệu và xác nhận trước khi ghi đè.

12. Rủi ro và cách giảm thiểu

| Rủi ro | Ảnh hưởng | Cách giảm thiểu |

| Dữ liệu chỉ lưu trên trình duyệt | Mất dữ liệu khi xoá cache hoặc đổi máy | Có xuất/nhập JSON và hướng dẫn sao lưu |

| WebGL không khả dụng | Không hiển thị mô phỏng 3D | Có fallback Canvas 2D và thông báo rõ ràng |

| Nội dung dài làm vỡ bố cục | Tràn chữ hoặc bảng | Dùng min-width, wrap, scroll container và kiểm thử nội dung dài |

| Phân quyền phía client | Không phù hợp triển khai production thật | Ghi rõ đây là bản mock, cần backend và kiểm tra quyền ở server khi triển khai thật |

| Mật khẩu demo bị dùng ngoài phạm vi | Rủi ro nếu triển khai công khai | Chỉ dùng tài khoản mẫu trong môi trường demo |

| Tài liệu lệch phiên bản | Số liệu 25/26 màn hình không nhất quán | Lấy Canvas và bảng màn hình mới nhất làm nguồn đối chiếu |

13. Kết luận

VectorSpace hướng tới việc biến Đại số tuyến tính thành trải nghiệm trực quan: 
Người học có thể thấy phép biến đổi, thử phép tính, luyện tập và nhận phản hồi.
Giảng viên có thể quản lý nội dung và chấm bài.
Quản trị viên có thể kiểm soát hệ thống.


14. Tài liệu liên quan

- [README](../README.md)
- [Sơ đồ trang](sitemap.md)
- [Luồng người dùng](user-flows.md)
- [Bảng kiểm kê màn hình](screen-list.md)
- [Wireframe](wireframes.md)
- [Component](components.md)
- [Trạng thái](states.md)
- [Hướng dẫn Figma/Canvas](figma-canvas-guide.md)
