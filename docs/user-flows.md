# Luồng người dùng — VectorSpace

Phiên bản: **v1.1 · 26/11/2026**. Mã `VS-xx` khớp với [bảng kiểm kê màn hình](screen-list.md) và [sơ đồ trang](sitemap.md). Luồng dưới đây mô tả hành vi thực tế của bản frontend dùng `localStorage`, không phải luồng backend giả định.

## 1. Quy ước chung

| Ký hiệu | Ý nghĩa |
| --- | --- |
| C | Khách hoặc người đã đăng nhập đều xem được |
| SV | Sinh viên đã đăng nhập |
| GV | Giảng viên hoặc quản trị viên |
| AD | Quản trị viên |
| LOGIN | Bất kỳ vai trò nào đã đăng nhập |
| L / E / ERR | Đang tải / rỗng / lỗi |
| P / OK / R / X | Chờ xử lý / thành công / bị từ chối / đã huỷ |

Nguyên tắc:

1. Trang `data-auth` chuyển khách về đăng nhập và chuyển sai vai trò về 403.
2. Trang tài khoản dùng chung hiển thị empty state “Cần đăng nhập”, không redirect cứng.
3. Thao tác ghi kiểm tra quyền lại tại thời điểm bấm nút.
4. Dữ liệu học tập lưu trong `vs_db_v1`; nháp bài làm trong `localStorage` hoặc `sessionStorage`.
5. URL `next` chỉ nhận tên tệp HTML an toàn, không nhận URL ngoài site.

## 2. Luồng Khách khám phá và học thử

**Mã:** UF-01 · **Vai trò:** C · **Màn hình:** VS-01 → VS-02 → VS-03/04/05/08/09.

```mermaid
flowchart LR
  A[VS-01 Trang chủ] --> B[VS-02 Khóa học]
  A --> C[VS-03 Lab 3D]
  A --> D[VS-05 Ma trận]
  A --> E[VS-08 Flashcards]
  A --> F[VS-09 Hỏi đáp]
  B --> G[VS-04 Bài giảng]
  G --> C
  G --> D
  F --> H{Xem chi tiết?}
  H -->|Có| I[VS-09 #/id]
  H -->|Không| F
```

| Bước | Hành động | Kết quả | Trạng thái biên |
| --- | --- | --- | --- |
| 1 | Mở trang chủ | Hero, lab thu nhỏ, nhóm bạn, khóa nổi bật | Danh sách trống → empty từng khu vực |
| 2 | Tìm/lọc khóa học | Cập nhật danh sách theo từ khoá/trạng thái | Không khớp → “Không tìm thấy khóa học phù hợp” |
| 3 | Mở bài giảng | Hiển thị mục tiêu, nội dung, mô phỏng, bài tập | ID không tồn tại → empty “Không tìm thấy bài giảng” |
| 4 | Dùng lab hoặc máy tính | Tương tác ngay, không cần tài khoản | Giá trị không hợp lệ → thông báo inline |
| 5 | Lật flashcard | Lật thẻ, đánh dấu nhớ/ôn | Khách không lưu tiến độ theo tài khoản |
| 6 | Xem Q&A | Đọc câu hỏi và câu trả lời | ID không tồn tại → empty “Không tìm thấy câu hỏi” |
| 7 | Hỏi/trả lời/vote | Yêu cầu đăng nhập | Khách → `login.html?next=qa.html...` |

Điểm chuyển tiếp chính: CTA “Mở phòng lab”, “Xem khóa học”, breadcrumb khóa học, footer và menu Luyện tập.

## 3. Luồng đăng nhập và điều hướng theo vai trò

**Mã:** UF-02 · **Vai trò:** C → SV/GV/AD · **Màn hình:** VS-10.

```mermaid
flowchart TD
  A[Mở VS-10] --> B{Nhập email và mật khẩu}
  B -->|Thiếu dữ liệu| C[ERR trường nhập]
  C --> B
  B -->|Gửi| D[P: Đang kiểm tra]
  D --> E{Tài khoản hợp lệ?}
  E -->|Sai email/mật khẩu| F[ERR: Email hoặc mật khẩu không đúng]
  F --> B
  E -->|Chờ duyệt| G[R: Tài khoản đang chờ duyệt]
  E -->|Bị từ chối| H[R: Tài khoản đã bị từ chối]
  E -->|Bị khoá| I[R: Tài khoản đã bị khoá]
  E -->|Hợp lệ| J[OK: Lưu phiên]
  J --> K{Có next an toàn?}
  K -->|Có| L[Quay lại trang yêu cầu]
  K -->|Không| M{Vai trò}
  M -->|SV| N[VS-15 Tiến độ]
  M -->|GV| O[VS-16 Soạn bài]
  M -->|AD| P[VS-22 Dashboard]
```

| Điều kiện | Hành vi |
| --- | --- |
| `?next=my-progress.html` | Sau đăng nhập quay lại đúng VS-15 |
| `?next=https://example.com` | Không dùng `next`; chuyển theo vai trò |
| `?as=student|teacher|admin` | Điền sẵn email demo và mật khẩu `123456` |
| Nút tài khoản demo | Chỉ điền form; người dùng vẫn bấm “Đăng nhập” |
| Đã đăng nhập | Hiển thị phiên hiện tại và liên kết đăng nhập tài khoản khác |
| Ghi nhớ đăng nhập | Hiện tại là lựa chọn giao diện; phiên vẫn lưu `localStorage` trong bản mock |

## 4. Luồng đăng ký và duyệt tài khoản

**Mã:** UF-03 · **Vai trò:** C → AD · **Màn hình:** VS-11 → VS-10 → VS-20.

```mermaid
flowchart LR
  A[VS-11 Nhập thông tin] --> B{Kiểm tra form}
  B -->|Lỗi| C[ERR từng trường]
  C --> A
  B -->|Hợp lệ| D[P: Đang tạo tài khoản]
  D --> E[OK: Tạo user status=pending]
  E --> F[VS-11 Success + Nene]
  F --> G[VS-10 Đăng nhập]
  G -->|pending| H[R: Chờ duyệt]
  I[AD mở VS-20] --> J{Tìm user pending}
  J -->|Duyệt| K[OK: active]
  J -->|Từ chối| L[R: rejected]
  K --> G
```

Chi tiết:

- Họ tên tối thiểu 2 ký tự; email hợp lệ và chưa tồn tại.
- Mật khẩu tối thiểu 6 ký tự; hai lần nhập phải khớp.
- Bắt buộc đồng ý điều khoản.
- Vai trò đăng ký: sinh viên hoặc giảng viên.
- Tài khoản mới luôn `pending`; giảng viên cần quản trị viên xác minh.
- Quản trị viên duyệt/từ chối trong VS-20; người dùng không thể tự kích hoạt.

## 5. Luồng quên mật khẩu

**Mã:** UF-04 · **Vai trò:** C · **Màn hình:** VS-12.

```mermaid
flowchart LR
  A[VS-12 Nhập email] --> B{Email hợp lệ?}
  B -->|Không| C[ERR trường email]
  C --> A
  B -->|Có| D[P: Đang gửi]
  D --> E[OK: Thông báo đã gửi]
  E --> F[Bút Chì + CTA đăng nhập]
```

Bản mock không gửi email thật và không tiết lộ email có tồn tại hay không. Nội dung thông báo phải trung lập để tránh liệt kê tài khoản.

## 6. Luồng học bài và lưu tiến độ

**Mã:** UF-05 · **Vai trò:** C; lưu tiến độ SV · **Màn hình:** VS-04 → VS-15.

```mermaid
flowchart TD
  A[VS-04 Mở bài] --> B{Người dùng?}
  B -->|Khách| C[Xem bài và mô phỏng]
  C --> D{Bấm đánh dấu đã học}
  D --> E[Yêu cầu đăng nhập]
  B -->|SV| F[Xem bài và mô phỏng]
  F --> G{Bấm đánh dấu đã học}
  G -->|Chưa học| H[OK: Thêm completedLessons]
  G -->|Đã học| I[OK: Bỏ đánh dấu]
  H --> J[VS-15 Cập nhật KPI và progress]
  I --> J
```

- Tiến độ tính trên các bài giảng `published`.
- Bài giảng có mô phỏng dùng iframe/chế độ nhúng nội bộ.
- Nút bài trước/sau chỉ điều hướng trong khóa học.
- Trạng thái hoàn thành thể hiện bằng biểu tượng, chữ và màu, không chỉ màu.

## 7. Luồng máy tính ma trận

**Mã:** UF-06 · **Vai trò:** C · **Màn hình:** VS-05.

```mermaid
flowchart TD
  A[Chọn kích thước và nhập A] --> B{Kèm cột b?}
  B -->|Có| C[Nhập b]
  B -->|Không| D[Bấm Tính toán]
  C --> D
  D --> E{Mọi ô hợp lệ?}
  E -->|Không| F[ERR: Đánh dấu ô lỗi]
  F --> A
  E -->|Có| G[OK: Tính rank/det/inverse/solve]
  G --> H{Chọn tab}
  H -->|Gauss| I[Stepper từng bước]
  H -->|Định thức| J[Stepper + tích đường chéo]
  H -->|Nghịch đảo| K[Gauss–Jordan hoặc cảnh báo suy biến]
  H -->|Giải hệ| L{Nghiệm}
  L -->|Duy nhất| M[Đọc nghiệm]
  L -->|Vô số| N[Hiển thị số ẩn tự do]
  L -->|Vô nghiệm| O[Cảnh báo rank A < rank A b]
```

Hỗ trợ phân thức chính xác như `1/3`, `-2/5`. Ô trụ màu xanh, dòng vừa thay đổi màu vàng. Stepper có Trước/Sau/Xem tất cả.

## 8. Luồng làm đề kiểm tra

**Mã:** UF-07 · **Vai trò:** C; lưu kết quả SV · **Màn hình:** VS-06.

```mermaid
flowchart TD
  A[VS-06 Danh sách đề] --> B{Có đề published?}
  B -->|Không| C[E: Chưa có đề nào được mở]
  B -->|Có| D[Chọn đề]
  D --> E{Có nháp còn hạn?}
  E -->|Có| F[Khôi phục nháp]
  E -->|Không| G[Bắt đầu + đặt endsAt]
  F --> H[Làm bài: chọn đáp án, viết tự luận, gắn cờ]
  G --> H
  H --> I[Lưu sessionStorage sau mỗi thay đổi]
  H --> J{Hết giờ?}
  J -->|Có| K[Tự nộp]
  J -->|Không| L{Bấm nộp?}
  L -->|Chưa| H
  L -->|Có| M[Xác nhận nộp]
  M -->|Huỷ| H
  M -->|Đồng ý| K
  K --> N{Đã đăng nhập SV?}
  N -->|Có| O[OK: Lưu submission]
  N -->|Không| P[Hiển thị kết quả, không lưu]
  O --> Q[Kết quả + xem lại từng câu]
  P --> Q
```

| Sự kiện | Dữ liệu lưu | Hậu quả |
| --- | --- | --- |
| Bắt đầu | `startedAt`, `endsAt`, câu trả lời rỗng | Đồng hồ bắt đầu chạy |
| Trả lời/viết/gắn cờ | `vs_exam_attempt_<id>` trong `sessionStorage` | Tải lại trang vẫn khôi phục nếu chưa hết hạn |
| Hết giờ | Thời điểm còn lại ≤ 0 | Tự nộp một lần |
| Nộp | `submissions` nếu là SV | MCQ tự chấm; tự luận chờ GV |
| Huỷ giữa bài | `status=cancelled` nếu là SV | Không tính điểm, có thể xem lại trạng thái |
| Nháp hết hạn | `endsAt <= Date.now()` | Bỏ nháp cũ, bắt đầu lượt mới |

## 9. Luồng tự luận

**Mã:** UF-08 · **Vai trò:** C; nộp SV · **Màn hình:** VS-07 → VS-18.

```mermaid
flowchart LR
  A[Chọn câu + lọc độ khó] --> B[Viết bài làm]
  B --> C[Tự động lưu nháp 700ms]
  C --> D{Mở gợi ý?}
  D -->|Có| E[Hiển thị gợi ý lần lượt]
  E --> B
  D -->|Không| F{Bấm nộp}
  B --> F
  F --> G{Ít nhất 40 ký tự?}
  G -->|Không| H[ERR: Bài làm quá ngắn]
  H --> B
  G -->|Có| I[Chấm sơ bộ theo ý chính]
  I --> J{SV?}
  J -->|Có| K[P: Lưu submission chờ chấm]
  J -->|Không| L[Chỉ hiển thị điểm gợi ý]
  K --> M[Xem đáp án mẫu]
  L --> M
```

- Có 8 câu tự luận, 3 mức độ: dễ, trung bình, khó.
- Điểm tự chấm chỉ là gợi ý; `score` chính thức vẫn `null` cho đến khi GV chấm.
- Bấm “Làm lại” cần xác nhận và xoá nháp.

## 10. Luồng flashcards

**Mã:** UF-09 · **Vai trò:** C; lưu trạng thái SV · **Màn hình:** VS-08.

```mermaid
flowchart LR
  A[Chọn chủ đề] --> B{Còn thẻ?}
  B -->|Không| C[E: Không có thẻ phù hợp]
  B -->|Có| D[Xem mặt trước]
  D -->|Click/Space| E[Lật thẻ]
  E --> F{Nhớ / Ôn}
  F -->|Nhớ| G[OK: Đánh dấu remembered]
  F -->|Ôn| H[OK: Đánh dấu review]
  G --> I[Thẻ tiếp theo]
  H --> I
  I --> B
```

Phím Space lật thẻ khi không đang ở trong ô nhập. Trạng thái thẻ lưu theo `vs_flash_v1_<userId>`.

## 11. Luồng hỏi đáp

**Mã:** UF-10 · **Vai trò:** C; ghi dữ liệu LOGIN · **Màn hình:** VS-09.

```mermaid
flowchart TD
  A[Danh sách Q&A] --> B[Tìm/lọc tag]
  B --> C{Kết quả?}
  C -->|Không| D[E: Không tìm thấy câu hỏi]
  D -->|Xoá bộ lọc| A
  C -->|Có| E[Mở chi tiết #/id]
  E --> F{Vote?}
  F -->|Có| G[Yêu cầu đăng nhập + cập nhật vote]
  E --> H{Trả lời?}
  H -->|Có| I[Yêu cầu đăng nhập + kiểm tra nội dung]
  I --> J[OK: Thêm answer]
  E --> K{Chọn đáp án hay nhất?}
  K -->|Có| L[Kiểm tra quyền tác giả/GV]
  L --> M[OK: Cập nhật best + resolved]
```

Câu hỏi mới mở dialog, kiểm tra tiêu đề/nội dung/tag. Vote và trả lời không cho khách ghi dữ liệu. Đáp án hay nhất được thể hiện bằng viền xanh và nhãn rõ ràng.

## 12. Luồng giảng viên soạn bài, giao bài và chấm

**Mã:** UF-11 · **Vai trò:** GV · **Màn hình:** VS-16 → VS-17 → VS-18 → VS-19.

```mermaid
flowchart TD
  A[VS-16 Chọn/tạo bài] --> B[Điền form + xem trước]
  B --> C{Kiểm tra hợp lệ?}
  C -->|Không| D[ERR từng trường]
  D --> B
  C -->|Nháp| E[OK: Lưu draft]
  C -->|Xuất bản| F[OK: Lưu published]
  F --> G[VS-17 Tạo bài tập/đề]
  G --> H[Chọn câu hỏi MCQ/tự luận]
  H --> I[Đóng/Mở bài tập hoặc Xuất bản/Thu hồi đề]
  I --> J[SV làm bài và nộp]
  J --> K[VS-18 Chọn bài chờ chấm]
  K --> L[Nhập điểm + nhận xét]
  L --> M[OK: graded + notification]
  M --> N[VS-19 Thống kê lớp cập nhật]
```

Quy tắc:

- Bài xuất bản cần nội dung ít nhất 40 ký tự; tiêu đề ít nhất 5 ký tự; tóm tắt ít nhất 10 ký tự.
- Thời lượng 5–180 phút.
- Xoá bài giảng cần xác nhận.
- Bài tập có trạng thái `open/closed`; đề có `draft/published`.
- Chấm bài có điểm gợi ý cho tự luận, nhưng GV nhập điểm chính thức.
- Mở lại bài chấm hoặc huỷ bài đều cần xác nhận và ghi nhận trạng thái.

## 13. Luồng quản trị hệ thống

**Mã:** UF-12 · **Vai trò:** AD · **Màn hình:** VS-20 → VS-21 → VS-22.

```mermaid
flowchart TD
  A[VS-22 Dashboard] --> B[VS-20 Người dùng]
  B --> C[Duyệt/Từ chối/Khoá/Mở/Tạo/Xoá]
  C --> D{Cập nhật dữ liệu}
  D --> E[OK: Lưu users]
  A --> F[VS-21 Khóa học và chương]
  F --> G[Tạo/Sửa/Lưu trữ/Xoá]
  G --> H{Xoá khóa?}
  H -->|Có| I[Xác nhận cascade chương/bài]
  H -->|Không| J[Lưu thay đổi]
  I --> J
  A --> K[Cấu hình maintenance/approve/email]
  K --> L[OK: Lưu settings]
  A --> M[Đặt lại dữ liệu]
  M --> N[Xác nhận]
  N -->|Đồng ý| O[OK: Khôi phục db mẫu]
```

Quản trị viên không thể tự xoá tài khoản đang đăng nhập. Reset dữ liệu là thao tác nguy hiểm, phải xác nhận rõ.

## 14. Luồng sao lưu và phục hồi JSON

**Mã:** UF-13 · **Vai trò:** LOGIN · **Màn hình:** VS-24.

```mermaid
flowchart TD
  A[VS-24 Sao lưu] --> B[Xuất JSON]
  B --> C[Blob + download vectorspace-backup-YYYY-MM-DD.json]
  D[Nhập tệp] --> E{Kiểm tra đuôi và kích thước?}
  E -->|Lỗi| F[ERR: Tệp không hợp lệ/quá 5MB]
  E -->|Hợp lệ| G[Parse + validate schema]
  G -->|Lỗi| H[ERR: Dữ liệu không hợp lệ]
  G -->|Hợp lệ| I[Xác nhận thay thế dữ liệu]
  I -->|Huỷ| J[Không ghi dữ liệu]
  I -->|Đồng ý| K[Ghi localStorage + cập nhật VS.store.db]
  K --> L[Xoá phiên + tải lại]
  L --> M[VS-10 Đăng nhập lại]
```

Sao lưu gồm 12 collection: `users`, `courses`, `chapters`, `lessons`, `assignments`, `exams`, `questions`, `submissions`, `qa`, `notifications`, `flashcards`, `activity`. Không gồm phiên đăng nhập, theme, nháp chưa nộp và thiết lập giao diện.

## 15. Luồng lỗi và phân quyền

**Mã:** UF-14 · **Vai trò:** ALL · **Màn hình:** VS-13/14 và empty state.

| Tình huống | Kết quả | CTA |
| --- | --- | --- |
| Khách mở trang `data-auth` | Redirect VS-10 kèm `next` | Đăng nhập |
| Sai vai trò | Redirect VS-13 kèm `need` | Về trang chủ / đổi tài khoản |
| URL HTML không tồn tại | VS-14 | Xem khóa học / hỏi đáp |
| ID bài giảng không tồn tại | Empty state VS-04 | Xem danh sách khóa học |
| ID Q&A không tồn tại | Empty state VS-09 | Về danh sách |
| Lỗi JavaScript toàn cục | `data-js-error` trên `<html>` | Dùng thông báo lỗi thay vì trang trắng |
| Lỗi localStorage/quota | Thông báo lỗi tại thao tác | Không ghi một phần dữ liệu |

## 16. Bảng tóm tắt để đưa vào Figma/Canvas

| Luồng | Điểm bắt đầu | Điểm kết thúc | Nhánh lỗi chính | Dữ liệu thay đổi |
| --- | --- | --- | --- | --- |
| UF-01 | VS-01 | VS-02/03/04/05/08/09 | Empty tìm kiếm, ID không tồn tại | Không |
| UF-02 | VS-10 | VS-15/16/22 | Sai khoá, pending, rejected, locked | `vs_session_v1` |
| UF-03 | VS-11 | VS-10/20 | Form lỗi, email trùng | `users` |
| UF-04 | VS-12 | VS-12 success | Email không hợp lệ | Không |
| UF-05 | VS-04 | VS-15 | Chưa đăng nhập | `completedLessons` |
| UF-06 | VS-05 | VS-05 result | Ô nhập sai, suy biến | Không |
| UF-07 | VS-06 | VS-06 result/VS-15 | Hết giờ, nháp, huỷ | `submissions`, `sessionStorage` |
| UF-08 | VS-07 | VS-07/VS-18 | Bài quá ngắn | `submissions`, draft localStorage |
| UF-09 | VS-08 | VS-08 | Bộ lọc rỗng | Flashcard state |
| UF-10 | VS-09 | VS-09 | Chưa đăng nhập, câu đã xoá | `qa`, answers, votes |
| UF-11 | VS-16 | VS-19 | Validation, xác nhận xoá | `lessons`, `assignments`, `exams`, `submissions` |
| UF-12 | VS-22 | VS-20/21/22 | Tự xoá, cascade, reset | Toàn bộ mock DB |
| UF-13 | VS-24 | VS-10 | JSON sai, quota, huỷ | Toàn bộ mock DB |
| UF-14 | Bất kỳ | VS-10/13/14 | Sai quyền, sai route | Không |

Tài liệu liên quan: [Sơ đồ trang](sitemap.md) · [Wireframe](wireframes.md) · [Trạng thái](states.md) · [Hướng dẫn Figma/Canvas](figma-canvas-guide.md).
