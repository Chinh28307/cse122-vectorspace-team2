# Hướng dẫn thành phần tối thiểu — VectorSpace

Phiên bản: **v1.2 · 26/11/2026**. Nguồn token là `css/style.css`; tên class dưới đây có thể dùng trực tiếp khi tạo component Figma hoặc chuyển lại thành HTML.

1. Design token

# 1.1 Màu sáng

| Token | Giá trị | Công dụng |
| --- | --- | --- |
| `bg` | `#F4F7FB` | Nền trang |
| `surface` | `#FFFFFF` | Card, header, input |
| `surface-2` | `#EEF3F9` | Nền phụ, tab, table header |
| `ink` | `#0E1726` | Chữ chính |
| `muted` | `#5B6B80` | Chữ phụ, hint |
| `line` | `#E2E8F1` | Viền, divider |
| `brand` | `#0E9F8A` | CTA chính, focus |
| `brand-2` | `#0B7D6C` | Link, hover |
| `brand-soft` | `#DCF5F0` | Nền nhãn xanh |
| `accent` | `#4F46E5` | Nhấn phụ, gradient |
| `accent-soft` | `#EBE9FD` | Nền tím |
| `warn` | `#B45309` | Cảnh báo, chờ duyệt |
| `warn-soft` | `#FDF0C8` | Nền cảnh báo |
| `danger` | `#D92D20` | Lỗi, huỷ |
| `danger-soft` | `#FEE4E2` | Nền lỗi |
| `ok` | `#127A45` | Thành công, hoàn thành |
| `ok-soft` | `#DCFCE7` | Nền thành công |
| `info` | `#0B6BCB` | Thông tin |
| `info-soft` | `#E0EFFF` | Nền thông tin |

Màu nhân vật: pink `#EC4899`, violet `#7C3AED`, amber `#F59E0B`, blue `#2563EB`, lime `#65A30D`, coral `#F97316`.

# 1.2 Màu tối

| Token | Giá trị |
| --- | --- |
| `bg` | `#0A1322` |
| `surface` | `#101B2E` |
| `surface-2` | `#0D1729` |
| `ink` | `#E8EEF8` |
| `muted` | `#93A4BB` |
| `line` | `#1F2C44` |
| `brand` | `#2DD4BF` |
| `accent` | `#818CF8` |
| `danger` | `#F87171` |
| `ok` | `#4ADE80` |
| `info` | `#60A5FA` |

# 1.3 Spacing, radius, typography

| Nhóm | Giá trị |
| --- | --- |
| Spacing | 4, 8, 10, 12, 14, 16, 18, 22, 24, 30, 52 px |
| Radius | `radius-sm` 10, `radius` 14, badge/chip 999, dialog 16 px |
| Shadow | `0 2px 8px rgba(14,23,38,.06)`; `0 12px 32px rgba(14,23,38,.08)` |
| Body | Inter 15px / 1.6 |
| Heading | Be Vietnam Pro 22–38px / 1.2 / 700–800 |
| Small / xs | 13px / 12px |
| Mono | JetBrains Mono 13px |
| Grid | 12 columns, gutter 18, margin 22, max-width 1180 |

Font dự phòng: Segoe UI/system-ui; Consolas cho công thức. Nếu Google Fonts không tải, bố cục vẫn phải ổn định.

# 2. Layout component

| Class | Vai trò | Span desktop |
| --- | --- | --- |
| `.container` | Khung trang chứa grid 12 cột | 12 |
| `.vs-grid` | Grid 12 cột lồng | 12 |
| `.vs-col-1…12` | Span theo số cột | 1…12 |
| `.grid.cols-2` | Hai thẻ mỗi hàng | 6 + 6 |
| `.grid.cols-3` | Ba thẻ mỗi hàng | 4 + 4 + 4 |
| `.grid.cols-4` | Bốn thẻ mỗi hàng | 3 + 3 + 3 + 3 |
| `.split` | Nội dung phụ | 8 + 4 |
| `.split-side` | Điều hướng bên trái | 3 + 9 |
| `.hero` | Trang chủ | 6 + 6 |
| `.auth-split` | Đăng nhập/đăng ký | 5 + 7 |
| `.footer-in` | Footer | 4 + 3 + 3 + 2 |

Quy tắc: không hard-code `grid-template-columns: 1fr 1fr` cho khung trang; dùng span 12 cột. Mobile vẫn giữ lưới 12 cột, đổi các item sang `1 / -1` hoặc span phù hợp.

## 3. Thành phần tối thiểu

### 3.1 Button `.btn`

| Variant | Dùng khi | Màu |
| --- | --- | --- |
| `.btn-primary` | Một hành động chính trong vùng | Brand gradient |
| `.btn-accent` | Hành động học tập nổi bật | Violet → pink |
| `.btn-ghost` | Hành động phụ, thoát | Surface + line |
| `.btn-soft` | Hành động phụ trong card | Brand-soft |
| `.btn-danger` | Xoá, huỷ, thao tác nguy hiểm | Danger-soft |

Kích thước: `.btn` cao khoảng 40px; `.btn-sm` 34px; `.btn-xs` 28px; `.btn-block` full width. States: default, hover, active, focus-visible, disabled, loading. Khi loading vẫn giữ chiều rộng và đổi nhãn “Đang…”, không dùng spinner làm duy nhất tín hiệu.

Quy tắc:

- Mỗi vùng tối đa một primary.
- Nút nguy hiểm luôn có xác nhận nếu xoá dữ liệu.
- Icon + text cho nút quan trọng; icon-only bắt buộc `aria-label`.
- Vùng chạm mobile nên đạt tối thiểu 44px nếu có đủ chỗ.

### 3.2 Input / textarea / select `.field`

Cấu trúc: `label` → control → `hint` hoặc `err`. Control cao khoảng 43px, radius 10, border 1.

States:

- Default: `surface` + `line`.
- Focus: viền `brand` + halo 3px alpha 18%.
- Invalid: `.field.invalid`, viền `danger`, hiển thị `.err`.
- Disabled: opacity thấp, không nhận focus.
- Readonly: giữ contrast, không dùng như placeholder.

`.field-row` là 2 cột; xuống mobile thành 1 cột. Search có icon tuyệt đối và padding-left 38px.

### 3.3 Checkbox / switch `.check`, `.switch`

- Checkbox dùng accent-color brand.
- Switch 42×24, track radius 999, thumb 18px.
- Cả hai phải có label thật; không dùng màu làm trạng thái duy nhất.
- Nhãn dài được phép wrap; vùng chạm bao gồm cả text.

### 3.4 Card `.card`, `.card-pad`, `.card-hover`

Nền surface, viền line, radius 14, shadow nhẹ. `.card-pad` thêm 22px. `.card-hover` nâng 3px và tăng shadow khi hover; không áp dụng cho thẻ chứa nút nhỏ trên mobile.

Cấu trúc chuẩn: media/icon → heading → meta → body → footer/action. Nội dung dài ưu tiên min-height ổn định hoặc line-clamp có ý nghĩa.

### 3.5 Badge / chip

| Badge | Trạng thái |
| --- | --- |
| `.badge-ok` | Active, published, graded, resolved |
| `.badge-warn` | Pending, chờ duyệt, chờ chấm |
| `.badge-danger` | Rejected, locked, cancelled |
| `.badge-info` | Draft, thông tin |
| `.badge-brand` | Student, khóa đang học |
| `.badge-accent` | Teacher, đặc biệt |

Chip là bộ lọc có `active`; badge là nhãn trạng thái, không nên cho bấm nếu không có hành động.

### 3.6 Notice / toast

Notice inline: `.notice`, `.notice.info`, `.notice.warn`, `.notice.danger`. Mỗi notice có tiêu đề hoặc câu đầu rõ ràng và CTA nếu người dùng có thể khắc phục.

Toast `.toast`/`.toast.ok`/`.toast.err` xuất hiện bottom-right, max-width 360px, tự ẩn. Không đặt thông tin quan trọng duy nhất trong toast.

### 3.7 Empty / loading / error

- `.empty` có icon 54px, heading 16px, mô tả, CTA tuỳ chọn.
- `.skeleton` với `.h-14`, `.h-40`; giữ cấu trúc và kích thước gần nội dung thật.
- `.notice.danger` cho lỗi có thể thử lại.
- Lỗi toàn trang dùng mascot Bo/Kazama, không dùng khuôn mặt vui.

### 3.8 Tabs `.tabs`

Nền surface-2, padding 4, radius 11; tab active surface + shadow. Dùng cho chức năng cùng cấp, không dùng cho điều hướng trang. Trên mobile wrap và cho phép cuộn ngang nếu cần.

### 3.9 KPI / progress

`.kpi` gồm number 27px/800, label 12.5px uppercase, icon 38px. Grid KPI 4 thẻ span 3. `.progress` cao 9px, fill gradient brand → accent. Fill phải kèm text phần trăm cho trình đọc màn hình.

### 3.10 Table `.tbl`

- Bao ngoài `.table-wrap` cuộn ngang.
- Table min-width 640px.
- Header uppercase 11.5px, nền surface-2.
- Cell padding 12×14, divider line.
- Hàng hover và selected dùng nền nhấn rõ.
- Mobile không coi bảng thành “card” tự động nếu chưa thiết kế; giữ cuộn ngang trong khung.

### 3.11 Dialog / confirm

`.dlg` rộng tối đa 560px, radius 16, backdrop tối + blur. Dialog có header/body/footer; focus được quản lý bằng `<dialog>`. Xác nhận huỷ/xoá dùng tiêu đề nêu rõ hậu quả và nút “Huỷ” + “Xác nhận”.

### 3.12 Avatar / user chip

Avatar 32px, initials trắng trên gradient. `.avatar-lg` 64px, `.avatar-xl` 88px. User chip có tên + vai trò; tên dài ellipsis.

### 3.13 Matrix / formula

- `.mat-wrap` và `.mat` dùng JetBrains Mono.
- Ngoặc ma trận bằng border trái/phải 2px.
- `.hl-cell` vàng cho phép tính hiện tại; `.hl-cell2` xanh cho kết quả.
- `.formula` nền surface-2, overflow-x auto.
- `.step` timeline có node và phép toán mono.
- Không dùng HTML table cho bố cục; bảng dữ liệu mới dùng `.tbl`.

### 3.14 Flashcard

Thẻ 300px cao, perspective 1200, flip 550ms. Mặt trước surface, mặt sau surface-2. Term 26px/800, definition tối đa 520px. Có phím Space và nút “Ôn/Nhớ”; trạng thái không chỉ dựa vào màu thẻ.

### 3.15 Mascot

| Nhân vật | Tính cách / công dụng | Kích thước thường dùng |
| --- | --- | --- |
| Shin | Người dẫn đường vui vẻ | 72 mini, 150 hero, 112 success |
| Bút Chì | Giải thích, bước làm | 64–112 |
| Kazama | Thử thách, lỗi cần xử lý | 72–128 |
| Nene | Đăng ký, chúc mừng | 72–150 |
| Bo | 403/404, lỗi nhẹ | 128–150 |

Slot: `<span data-mascot="shin" data-size="150" data-mood="happy"></span>`. Không dùng emoji thay cho nhân vật; SVG giữ `aria-hidden` nếu có text mô tả bên cạnh.

### 3.16 Banner học tập

Canvas banner có nút tạm dừng/phát, trạng thái `aria-pressed`, chế độ reduce-motion. Không dùng animation để truyền đạt duy nhất nội dung toán học. Có nhãn text và legend cố định.

## 4. Iconography & nhãn

- Icon inline SVG dùng `VS.icon(name, size)`.
- Stroke 1.8–2, bo góc, kích thước 16–24.
- Icon trong nút không thay thế nhãn khi hành động có thể hiểu nhầm.
- Nút tài khoản, chuông, đóng dialog bắt buộc accessible name.

Giọng văn: tiếng Việt ngắn, thân thiện, không đổ lỗi người dùng. Ví dụ: “Điểm phải trong khoảng 0 – 10”, “Bài làm cần ít nhất 40 ký tự”, “Chưa có đề nào được mở”.

## 5. Accessibility checklist

- [ ] Contrast chữ thường tối thiểu 4.5:1; chữ lớn 3:1.
- [ ] Focus-visible 2px brand, offset 2px trên mọi control.
- [ ] Thứ tự tab theo thị giác.
- [ ] `aria-current` cho nav hiện tại; `aria-pressed` cho toggle.
- [ ] Error gắn với input và có văn bản, không chỉ viền đỏ.
- [ ] Canvas có mô tả hoặc kết quả tương đương dạng text.
- [ ] Không animation khi `prefers-reduced-motion` hoặc `body.reduce-motion`.
- [ ] Dialog focus trap và Esc đóng; nút xác nhận rõ ràng.
- [ ] Table có header scope và khung cuộn nhìn thấy.
- [ ] Skip-link “Bỏ qua điều hướng” đưa tới `#main`.

## 6. Quy ước Figma/Canvas

- Component token: `C/Button/Primary/Default`, `C/Field/Input/Invalid`, `C/Card/Course`.
- Property: `State`, `Size`, `Variant`, `Icon`, `Label`, `Disabled`, `Loading`.
- Auto Layout gap 8/12/16; padding theo token.
- Frame token: `VS-06 / đề kiểm tra / mobile`.
- Layer nhóm: `Header`, `Main`, `Timer`, `Question`, `Footer`.
- Không dùng màu hex trực tiếp trong layer production; dùng variable.

Tài liệu liên quan: [Wireframe](wireframes.md) · [Trạng thái](states.md) · [Bảng token CSV](tables/design-tokens.csv).
