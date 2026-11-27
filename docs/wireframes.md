# Wireframe & hệ thống 12 cột — VectorSpace

Phiên bản: **v1.1 · 26/11/2026**. Đây là bản wireframe cấp thấp, dùng để dựng khung trong Figma/Canvas trước khi áp mockup màu sắc.

## 1. Khung khung vẽ chuẩn

| Thuộc tính | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Artboard | 1440 × 1024 | 768 × 1024 | 390 × 844 |
| Content frame rộng tối đa | 1180 px | 100% | 100% |
| Padding ngang ngoài | 22 px mỗi bên | 22 px | 22 px |
| Lưới | 12 cột | 12 cột | 12 cột |
| Gutter mặc định | 18 px | 18 px | 18 px |
| Khoảng cách dọc block | 16–24 px | 16–24 px | 12–20 px |
| Header | 64 px | 64 px | 60 px |
| Bán kính thẻ | 14 px | 14 px | 14 px |
| Text line-height | 1.55 body; 1.25 heading | Giống desktop | 1.55–1.6 |
| Điểm ngắt chính | >980 px | 721–980 px | ≤720 px |

Công thức:

```text
column = (content width − 11 × 18) / 12
```

| Viewport | Content width | Một cột | 6 cột + 5 gutter | 8 cột + 7 gutter | 9 cột + 8 gutter |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1440 | 1136 | 78.17 | 549 | 738.67 | 846.33 |
| 1280 | 1136 | 78.17 | 549 | 738.67 | 846.33 |
| 980 | 936 | 61.50 | 459 | 622 | 722.50 |
| 768 | 724 | 43.83 | 346 | 467.33 | 542 |
| 390 | 346 | 12.33 | 164 | 221.33 | 256 |

Quy ước ảo:

```text
 c1 c2 c3 c4 c5 c6 c7 c8 c9 c10 c11 c12
[ ][ ][ ][ ][ ][ ][ ][ ][ ][ ][ ][ ][ ][ ][ ]
 1  2  3  4  5  6  7  8  9  10 11 12
```

## 2. Quy tắc span

| Kiểu khối | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Full width | span 12 | span 12 | span 12 |
| Hero 6/6 | 6 + 6 | 12 + 12 | 12 + 12 |
| Nội dung phụ 8/4 | 8 + 4 | 12 + 12 | 12 + 12 |
| Nội dung phụ 9/3 | 9 + 3 | 12 + 12 | 12 + 12 |
| Điều hướng bài 3/9 | 3 + 9 | 12 + 12 | 12 + 12 |
| Danh sách/chấm 6/6 | 6 + 6 | 12 + 12 | 12 + 12 |
| Grid 2 thẻ | span 6 | span 6 | span 12* |
| Grid 3 thẻ | span 4 | span 4 | span 12* |
| Grid 4 thẻ | span 4 | span 6 | span 12* |
| Grid 5 nhân vật | 4,4,4,6,6 | 6,6,6,6,6 | 6 mỗi thẻ |

\* Với grid tài nguyên có thể giữ 2 thẻ mỗi hàng nếu min-width nội dung ≥140 px. Không dùng span 1–3 cho khối chứa chữ dài ở mobile.

## 3. W-01 · Trang chủ / VS-01

**Desktop:** `.container` → `.hero` 6/6 → grid nội dung → nhóm bạn → khóa học → CTA.

```text
┌ Header: logo ......... menu ........................ tài khoản ┐
├──────────────────── Content frame 1136px ─────────────────────┤
│ c1–c6                                        c7–c12          │
│ ┌ Eyebrow ──────────────────────────┐       ┌ Mô phỏng 3D ┐ │
│ │ H1                                  │       │ canvas    │ │
│ │ Mô tả 2–3 dòng                     │       │ preset    │ │
│ │ CTA chính + phụ                    │       │ legend    │ │
│ └───────────────────────────────────┘       └────────────┘ │
│                                                             │
│ c1–c4          c5–c8          c9–c12                        │
│ ┌ KPI 01 ───┐  ┌ KPI 02 ───┐  ┌ KPI 03 ───┐                │
│                                                             │
│ c1–c4 c5–c8 c9–c12                                          │
│ ┌ Shin ──┐  ┌ Kazama ─┐  ┌ Nene ──┐                        │
│ c1–c6              c7–c12                                   │
│ ┌ Bút Chì ─────────────┐  ┌ Bo ─────────────────────────┐   │
│                                                             │
│ c1–c12 ┌ Banner động chuyển động / giữa / áp dụng ──────────┐│
│ c1–c12 ┌ Section tiêu đề + link ──────────────────────────┐│
│ c1–c4      c5–c8      c9–c12                                │
│ ┌ Khóa ─┐   ┌ Khóa ─┐   ┌ Khóa ─┐                         │
└─────────────────────────────────────────────────────────────┘
```

**Mobile:** header thu gọn; hero stack; KPI grid 1 cột hoặc 2 cột ngắn; nhóm bạn 2 cột; khóa học 1 cột.

## 4. W-02 · Khóa học / VS-02

```text
c1–c12 ┌ Breadcrumb ──────────────────────────────────────────┐
c1–c12 ┌ Title + count + nút tạo khóa (AD) ────────────────────┐
c1–c12 ┌ Search ............... Filter level ........ Status ───┐
c1–c4       c5–c8       c9–c12
┌ Course card ┐ ┌ Course card ┐ ┌ Course card ┐
│ cover      │ │ cover      │ │ cover      │
│ title      │ │ title      │ │ title      │
│ progress   │ │ progress   │ │ progress   │
│ CTA        │ │ CTA        │ │ CTA        │
└────────────┘ └────────────┘ └────────────┘
```

## 5. W-03 · Bài giảng / VS-04

```text
c1–c12 ┌ Breadcrumb + thao tác (GV) ───────────────────────────┐
c1–c12 ┌ H1 bài giảng ─ Meta ────────────────────────────────┐

c1–c3          c4–c12
┌ Mục lục ┐    ┌ Nội dung lý thuyết ──────────────────────────┐
│ □ Mục 1 │    │ heading + đoạn + callout + công thức         │
│ ■ Mục 2 │    ├─────────────────────────────────────────────┤
│ □ Mục 3 │    │ c1–c12 Mô phỏng / iframe                     │
│         │    ├─────────────────────────────────────────────┤
│ Tiến độ │    │ Bài tập liên quan                           │
│ ▓▓▓░░  │    │ Trước / Hoàn thành / Tiếp                   │
└────────┘    └──────────────────────────────────────────────┘
```

Ở ≤980px mục lục chuyển lên trên, nội dung full width.

## 6. W-04 · Lab & ma trận / VS-03, VS-05

```text
c1–c12 ┌ Title + preset ──────────────────────────────────────┐
c1–c8                              c9–c12
┌ Không gian 2D/3D ────────────┐   ┌ Điều khiển ─────────────┐
│                               │   │ A  [..][..]            │
│      trục và vector           │   │    [..][..]            │
│                               │   │ b  [..][..]            │
│ [2D][3D] [Xoay] [Zoom]        │   │ Nhập phân số           │
│ legend    trạng thái          │   │ [Tính toán]            │
└───────────────────────────────┘   └────────────────────────┘
c1–c12 ┌ Tab: Hạng | det | nghịch đảo | Gauss | hệ Ax=b ─────┐
c1–c12 ┌ Kết quả dạng bảng ma trận + stepper ────────────────┐
```

VS-05 dùng `.mp-split` 4/8: công thức bên trái, kết quả và stepper bên phải.

## 7. W-05 · Đề kiểm tra / VS-06

```text
Intro: c1–c12 title + count
c1–c12 ┌ Chọn đề ─ Lọc ─────────────────────────────────────┐

Làm bài: c1–c9                                  c10–c12
┌ Câu hỏi ──────────────────────────────┐    ┌ Tình trạng ───┐
│ Tiến độ [▓▓▓▓░░░]                      │    │ 12 câu        │
│ Câu 3/12 · 1.5 điểm                   │    │ danh sách ô  │
│ Nội dung câu hỏi                      │    │ answered     │
│ ○ A  ○ B  ○ C  ○ D                    │    │ flagged      │
│ [Gắn cờ]                              │    └───────────────┘
│ Câu tự luận: textarea                │    ┌ Thời gian ────┐
│ [Trước] [Tiếp]                       │    │ 24:31         │
└────────────────────────────────────────┘    │ [Nộp bài]    │
                                              └───────────────┘
```

Nhỏ hơn 900px panel câu hỏi trạng thái chuyển thành thanh ngang/accordion; đồng hồ và nút nộp giữ nổi bật.

## 8. W-06 · Tự luận / VS-07

```text
c1–c12 title + filter độ khó + số câu
c1–c4                      c5–c12
┌ Danh sách câu ────────┐ ┌ Câu đang làm ──────────────────────┐
│ ● Câu 1 · dễ         │ │ Đề bài                            │
│ ○ Câu 2 · trung bình │ │ Gợi ý 1/3 [Mở gợi ý]            │
│ ○ Câu 3 · khó        │ │ Textarea 10 dòng                 │
│ Độ khó / lọc         │ │ Nháp tự động · 128 ký tự         │
│                      │ │ [Làm lại] [Kiểm tra] [Nộp bài]  │
└──────────────────────┘ └────────────────────────────────────┘
```

## 9. W-07 · Flashcards & Q&A / VS-08, VS-09

```text
VS-08: c1–c12 title + chủ đề
c1–c9                         c10–c12
┌ Flashcard ───────────────┐ ┌ Thống kê ──────┐
│         TERM             │ │ Nhớ 8 / Ôn 6 │
│        Lật mặt           │ │ Progress      │
│ [Space để lật]           │ └───────────────┘
└──────────────────────────┘ [Trước] [Ôn] [Nhớ] [Sau]

VS-09: c1–c9                         c10–c12
┌ Search + tag filter ──────┐ ┌ Tag phổ biến ───┐
│ c1–c12 Danh sách câu hỏi  │ │ Hot tags        │
│ tác giả | vote | answer   │ └─────────────────┘
│ ─────────────────────────│
│ c1–c12 Chi tiết + answers│
└───────────────────────────┘
```

## 10. W-08 · Chấm bài / VS-18

```text
c1–c12 title + badge pending + KPI 4 thẻ (span 3)
c1–c6                                  c7–c12
┌ Search + filter ──────────────────┐ ┌ Chi tiết bài ─────────────┐
│ ┌ Bảng submission ───────────────┐│ │ Tên SV · bài · ngày      │
│ │ SV | Bài | Ngày | Điểm | TT  ││ │ Bài viết/chi tiết MCQ   │
│ │ ▓ selected                    ││ │ Đáp án mẫu (details)    │
│ │                              ││ │ Gợi ý điểm [Áp dụng]    │
│ └──────────────────────────────┘│ │ Score | feedback        │
└──────────────────────────────────┘ │ [Lưu] [Chờ chấm]        │
                                      └─────────────────────────┘
```

Panel chi tiết sticky trên desktop; ≤960px xuống dưới bảng, không sticky.

## 11. W-09 · Quản trị / VS-20–22

```text
VS-22: c1–c12 title + khoảng thời gian
c1–c8                              c9–c12
┌ KPI 4 thẻ ─────────────────────┐ ┌ Settings card ───────────┐
│ c1–c12 Biểu đồ / bảng hoạt động │ │ Maintenance            │
│ c1–c12 Bảng gần đây              │ │ Auto approve           │
└─────────────────────────────────┘ └────────────────────────┘

VS-20: c1–c12 search + filter
c1–c12 table: user | role | status | joined | actions
VS-21: c1–c8 danh sách khóa/chương
        c9–c12 form tạo/sửa
```

## 12. W-10 · Đăng nhập/đăng ký / VS-10–11

```text
Desktop ≤880px:
c1–c5                               c6–c12
┌ Side gradient ─────────────────┐ ┌ Form card ──────────────────┐
│ Mascot 150px                  │ │ H1 + mô tả                  │
│ Bubble                        │ │ [Email]                     │
│ 3 lợi ích                     │ │ [Mật khẩu] [👁]            │
│ Toán học nổi                   │ │ Remember | Forgot           │
│                                 │ │ [Đăng nhập full width]     │
│                                 │ │ Footer link                 │
│                                 │ │ Demo accounts              │
└─────────────────────────────────┘ └─────────────────────────────┘

Mobile: side panel ẩn; mini mascot 72px ở trên; card span 12.
```

## 13. W-11 · Tiến độ, hồ sơ, cài đặt / VS-15, VS-23–24

```text
VS-15: c1–c12 title + KPI 4 thẻ
c1–c7                              c8–c12
┌ Biểu đồ tiến độ ──────────────┐ ┌ Profile mini ──────────────┐
│ progress khóa/bài            │ │ avatar + role              │
│ hoạt động gần đây             │ │ streak / mục tiêu          │
└────────────────────────────────┘ └────────────────────────────┘

VS-23: c1–c7 nội dung hồ sơ | c8–c12 thống kê
VS-24: c1–c7 tab nội dung     | c8–c12 điều hướng tab
```

## 14. W-12 · Trạng thái toàn trang

```text
403/404:
c1–c12 [mini header]
c1–c12 ┌────────────────────────────────────────┐
        │ mascot 128px + bubble                  │
        │ H1 lỗi + mô tả 2 dòng                  │
        │ [CTA chính] [CTA phụ]                  │
        └────────────────────────────────────────┘
c1–c12 [mini footer]

Empty/error trong trang:
c1–c12 ┌────────────────────────────────────────┐
        │ icon 24 + tiêu đề + mô tả + CTA        │
        └────────────────────────────────────────┘
```

## 15. Bảng triển khai 25 màn hình

| Mã | Màn hình | Pattern | Split desktop | State bắt buộc |
| --- | --- | --- | --- | --- |
| VS-01 | Trang chủ | W-01 | 6/6 | loading, banner paused |
| VS-02 | Khóa học | W-02 | grid 4/4/4 | loading, empty |
| VS-03 | Lab 3D | W-04 | 8/4 | preset, error canvas |
| VS-04 | Bài giảng | W-03 | 3/9 | missing id, loading |
| VS-05 | Ma trận | W-04 | 4/8 | invalid, result |
| VS-06 | Đề kiểm tra | W-05 | 9/3 | empty, active, timeout |
| VS-07 | Tự luận | W-06 | 4/8 | draft, short error |
| VS-08 | Flashcards | W-07 | 9/3 | empty, completed |
| VS-09 | Hỏi đáp | W-07 | 9/3 | empty, missing id |
| VS-10 | Đăng nhập | W-10 | 5/7 | invalid, disabled |
| VS-11 | Đăng ký | W-10 | 5/7 | invalid, success |
| VS-12 | Quên mật khẩu | W-10 | 5/7 | invalid, sent |
| VS-13 | 403 | W-12 | full | role denied |
| VS-14 | 404 | W-12 | full | route missing |
| VS-15 | Tiến độ | W-11 | 7/5 | guest empty, no activity |
| VS-16 | Soạn bài | W-10-form | 4/8 | draft, validation |
| VS-17 | Quản lý bài tập/đề | W-10-form | full + grid | closed, draft |
| VS-18 | Chấm bài | W-08 | 6/6 | pending, graded, cancelled |
| VS-19 | Thống kê lớp | W-11 | 7/5 + 6/6 | no data |
| VS-20 | Người dùng | W-09 | full table | pending, rejected |
| VS-21 | Khóa học AD | W-09 | 8/4 | draft, archived |
| VS-22 | Dashboard AD | W-09 | 8/4 | settings, reset confirm |
| VS-23 | Hồ sơ | W-11 | 7/5 | saved, error |
| VS-24 | Cài đặt | W-11 | 7/5 | theme, backup import |
| VS-25 | Thông báo | W-07 list | 9/3 | empty, unread |

## 16. Checklist khi tái dựng trong Figma/Canvas

- [ ] Tạo frame 1440, 768, 390 và 12 layout grid columns.
- [ ] Gutter 18, margin 22; không dùng “stretch” làm thay cho span.
- [ ] Đặt tên frame `VS-xx / màn hình / desktop|tablet|mobile`.
- [ ] Nhóm layer: Header, Main, Section, Card, Footer.
- [ ] Dùng Auto Layout cho header, button group, form row, KPI, card.
- [ ] Gắn biến màu/spacing/radius theo [tokens](tables/design-tokens.csv).
- [ ] Tạo variants cho button, field, badge, notice, tab, table row.
- [ ] Kiểm tra không có text box nhỏ hơn 44px chiều cao khi tương tác.
- [ ] Dùng state loading/empty/error từ [tài liệu trạng thái](states.md).
- [ ] Kiểm tra mobile 320px để xác nhận không tràn ngang.
