# Sơ đồ trang — VectorSpace

Mã `VS-xx` khớp với [bảng kiểm kê màn hình](screen-list.md). Sơ đồ mô tả **route thực tế**, không phải menu ẩn hay màn hình chỉ có trong Figma.

## 1. Sơ đồ tổng thể

```mermaid
flowchart TB
  HOME["VS-01 · index.html<br/>Trang chủ"]

  subgraph PUB["Công khai · Khám phá & Học tập"]
    COURSES["VS-02 · courses.html<br/>Khóa học"]
    LESSON["VS-04 · lesson-view.html?id=<br/>Bài giảng"]
    LAB["VS-03 · vector-visual.html<br/>Lab 3D / 2D"]
    MATRIX["VS-05 · matrix-practice.html<br/>Máy tính ma trận"]
    ESSAY["VS-07 · essay-practice.html<br/>Tự luận"]
    EXAM["VS-06 · exam-taking.html<br/>Đề kiểm tra"]
    FLASH["VS-08 · flashcards.html<br/>Flashcards"]
    QA["VS-09 · qa.html#/<id><br/>Hỏi đáp"]
  end

  subgraph AUTH["Xác thực"]
    LOGIN["VS-10 · login.html<br/>Đăng nhập"]
    REGISTER["VS-11 · register.html<br/>Đăng ký"]
    FORGOT["VS-12 · forgot-password.html<br/>Quên mật khẩu"]
  end

  subgraph SV["Sinh viên"]
    PROGRESS["VS-15 · my-progress.html<br/>Tiến độ của tôi"]
  end

  subgraph GV["Giảng viên / Quản trị"]
    EDITOR["VS-16 · lesson-editor.html<br/>Soạn bài giảng"]
    ASSIGN["VS-17 · assignment-manager.html<br/>Bài tập & đề"]
    GRADING["VS-18 · grading.html<br/>Chấm bài"]
    STATS["VS-19 · class-stats.html<br/>Thống kê lớp"]
  end

  subgraph AD["Quản trị"]
    USERS["VS-20 · admin-users.html<br/>Người dùng"]
    ADMINCOURSES["VS-21 · admin-courses.html<br/>Khóa học & chương"]
    DASHBOARD["VS-22 · admin-dashboard.html<br/>Dashboard"]
  end

  subgraph COMMON["Tài khoản · Cần đăng nhập"]
    PROFILE["VS-23 · profile.html<br/>Hồ sơ"]
    SETTINGS["VS-24 · settings.html<br/>Cài đặt & sao lưu"]
    NOTIF["VS-25 · notifications.html<br/>Thông báo"]
  end

  ERROR403["VS-13 · 403.html?need=<br/>Thiếu quyền"]
  ERROR404["VS-14 · 404.html<br/>Không tìm thấy"]

  HOME --> COURSES
  HOME --> LAB
  HOME --> MATRIX
  HOME --> FLASH
  HOME --> QA
  HOME --> LOGIN
  HOME --> REGISTER
  COURSES --> LESSON
  COURSES --> LAB
  COURSES --> MATRIX
  LESSON --> LAB
  LESSON --> MATRIX
  LESSON --> ESSAY
  LESSON --> EXAM
  LESSON --> FLASH
  ESSAY --> PROGRESS
  EXAM --> PROGRESS
  QA --> LOGIN
  LOGIN --> FORGOT
  LOGIN --> REGISTER
  LOGIN --> PROGRESS
  LOGIN --> EDITOR
  LOGIN --> DASHBOARD
  REGISTER --> LOGIN
  REGISTER --> HOME
  PROGRESS --> LAB
  PROGRESS --> MATRIX
  PROGRESS --> EXAM
  PROGRESS --> SETTINGS
  EDITOR --> LESSON
  ASSIGN --> EXAM
  ASSIGN --> GRADING
  GRADING --> NOTIF
  DASHBOARD --> USERS
  DASHBOARD --> ADMINCOURSES
  DASHBOARD --> STATS
  ADMINCOURSES --> COURSES
  PROFILE --> SETTINGS
  SETTINGS --> NOTIF
  HOME -. thông báo .-> NOTIF
  PROGRESS -. không đúng vai trò .-> ERROR403
  EDITOR -. không đúng vai trò .-> ERROR403
  DASHBOARD -. không đúng vai trò .-> ERROR403
  LESSON -. id không tồn tại .-> EMPTYLESSON["Empty state trong VS-04"]
  QA -. id không tồn tại .-> EMPTYQA["Empty state trong VS-09"]
```

## 2. Cây route để nhập Figma / Canvas

```text
VectorSpace
├── Công khai
│   ├── VS-01 Trang chủ
│   ├── VS-02 Khóa học
│   │   └── VS-04 Bài giảng ?id
│   ├── VS-03 Lab 3D
│   ├── VS-05 Máy tính ma trận
│   ├── VS-06 Đề kiểm tra
│   ├── VS-07 Tự luận
│   ├── VS-08 Flashcards
│   └── VS-09 Hỏi đáp / chi tiết #/id
├── Xác thực
│   ├── VS-10 Đăng nhập ?next ?as
│   ├── VS-11 Đăng ký
│   └── VS-12 Quên mật khẩu
├── Sinh viên
│   └── VS-15 Tiến độ của tôi
├── Giảng viên / Quản trị
│   ├── VS-16 Soạn bài giảng
│   ├── VS-17 Bài tập & đề
│   ├── VS-18 Chấm bài
│   └── VS-19 Thống kê lớp
├── Quản trị
│   ├── VS-20 Người dùng
│   ├── VS-21 Khóa học & chương
│   └── VS-22 Dashboard
├── Tài khoản
│   ├── VS-23 Hồ sơ
│   ├── VS-24 Cài đặt
│   └── VS-25 Thông báo
└── Lỗi
    ├── VS-13 403 ?need
    └── VS-14 404
```

## 3. Header theo vai trò

| Vai trò | Nhóm điều hướng chính | Khu vực tài khoản |
| --- | --- | --- |
| Khách | Trang chủ · Khóa học · Lab 3D · Luyện tập · Flashcards · Hỏi đáp | Đăng nhập · Đăng ký |
| Sinh viên | Nhóm công khai + Tiến độ | Avatar, tên, vai trò; Hồ sơ, Bảng điểm, Cài đặt, Đăng xuất |
| Giảng viên | Nhóm công khai + Bài giảng, Bài tập, Chấm bài, Thống kê | Avatar, tên, vai trò; Hồ sơ, Cài đặt, Đăng xuất |
| Quản trị | Trang chủ · Lab 3D · Luyện tập · Flashcards · Hỏi đáp + Người dùng, Quản lý khóa, Dashboard | Avatar, tên, vai trò; Hồ sơ, Cài đặt, Đăng xuất |

Chuông thông báo hiển thị trên mọi vai trò, kể cả khách; trang thông báo sẽ yêu cầu đăng nhập khi mở.

## 4. Query, hash và deep link

| Route | Tham số | Hành vi |
| --- | --- | --- |
| `lesson-view.html` | `?id=1` | Nạp bài giảng theo ID; không có bài → empty state trong trang |
| `login.html` | `?next=my-progress.html` | Quay lại đúng trang sau khi đăng nhập; chỉ nhận tên HTML an toàn |
| `login.html` | `?as=student|teacher|admin` | Điền sẵn email demo và mật khẩu `123456` |
| `403.html` | `?need=teacher,admin` | Hiển thị vai trò được phép |
| `qa.html` | `#/12` | Mở chi tiết câu hỏi ID 12; không tồn tại → empty state “Không tìm thấy câu hỏi” |
| `vector-visual.html` | `#mod-2d`, `#mod-3d` | Neo đến khu vực mô phỏng tương ứng |
| `exam-taking.html` | Không có query bắt buộc | Chọn đề mở; nháp đang làm nằm trong `sessionStorage` |

## 5. Quy tắc chuyển hướng và phân quyền

1. Trang có `data-auth` kiểm tra phiên khi `DOMContentLoaded`.
2. Chưa đăng nhập → `login.html?next=<trang hiện tại>`.
3. Đăng nhập nhưng sai vai trò → `403.html?need=<vai trò hợp lệ>`.
4. `profile.html`, `settings.html`, `notifications.html` không dùng redirect cứng; hiển thị **empty state “Cần đăng nhập”** kèm CTA.
5. Thao tác ghi trên trang công khai kiểm tra quyền tại thời điểm bấm nút, ví dụ nộp bài, hỏi đáp, hoàn thành bài giảng.
6. URL `next` được kiểm tra allowlist để không mở đường dẫn ngoài site.

## 6. Footer và điểm truy cập chéo

Footer có 4 nhóm: **Học tập**, **Công cụ**, **Tài khoản**, thương hiệu. Nhóm bạn Shin–Kazama–Nene–Bo–Bút Chì xuất hiện ở chân trang. Các CTA chính:

- Trang chủ → Lab 3D, Khóa học, Flashcards, Hỏi đáp, Tự luận.
- Khóa học → Bài giảng → Lab/Ma trận/Đề/Flashcards.
- Tiến độ → Luyện ma trận, Làm đề, xem chi tiết bài nộp.
- Bài tập → Đề kiểm tra và Chấm bài.
- Chấm bài → Thông báo kết quả cho sinh viên.
- Dashboard → Người dùng, Khóa học, Thống kê lớp.
- Cài đặt → Hồ sơ, Thông báo, Sao lưu & phục hồi.
