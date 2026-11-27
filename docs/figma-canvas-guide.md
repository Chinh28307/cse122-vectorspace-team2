# Hướng dẫn chuyển sang Figma / Canvas

Phiên bản: **v1.2 · 26/11/2026**. Mục tiêu: dựng lại được toàn bộ hệ thống giao diện từ tài liệu và dữ liệu bàn giao, không cần đoán màu, khoảng cách hoặc hành vi.

1. Thứ tự nhập

1. Tạo màu và typography từ `tables/design-tokens.csv`.
2. Tạo 3 artboard: Desktop 1440×1024, Tablet 768×1024, Mobile 390×844.
3. Áp 12-column layout grid, gutter 18, margin 22.
4. Tạo component từ `tables/components.csv`.
5. Dựng frame theo `tables/grid-layouts.csv`.
6. Đặt nội dung theo `tables/screens.csv`.
7. Nối prototype theo `tables/user-flows.csv`.
8. Gắn ảnh tham chiếu từ `assets/mockups/desktop` và `assets/mockups/mobile`.
9. Gắn nhân vật từ `assets/brand/*.svg`.
10. Tạo variants trạng thái từ `tables/states.csv`.

2. Import CSV

Mở bảng CSV bằng Excel/LibreOffice rồi import hoặc copy vào plugin CSV-to-Figma. UTF-8 được dùng cho tiếng Việt. Mỗi dòng là một component/frame/flow, không dùng dòng trống thừa.

| Tệp | Dùng để |

| `screens.csv` | Tạo page và frame theo 25 màn hình |
| `user-flows.csv` | Tạo prototype connections và ghi chú |
| `components.csv` | Tạo component set và variants |
| `states.csv` | Tạo state variants |
| `grid-layouts.csv` | Tạo layout grid và Auto Layout |
| `design-tokens.csv` | Tạo variables |

3. Figma variables

Đặt tên theo cấu trúc:

  text
color/bg
color/surface
color/ink
color/brand
color/danger
space/8
space/16
radius/card
type/body
grid/gutter


Mode sáng: các giá trị `light`. 
Mode tối: các giá trị `dark`. 
Không tạo mode riêng cho từng màn hình.

Typography đề xuất:

- Heading dùng **Be Vietnam Pro** 700–800; body dùng Inter.
- Body/Regular 15/24
- Body/Semibold 15/24
- Heading 1 38/47.5
- Heading 2 30/37.5
- Heading 3 18/22.5
- Label 13/20
- Caption 12/18
- Code 13/20

4. Layout grid chuẩn

Desktop:

- Frame 1440.
- Max width 1180, margin 22.
- Count 12, type stretch, gutter 18.
- Content thực tế 1136, mỗi cột 78.17.
- Hero: 6/6. Nội dung phụ: 8/4 hoặc 9/3. Sidebar: 3/9.

Tablet:

- Frame 768.
- Margin 22, content 724, mỗi cột 43.83.
- Các split chính stack theo breakpoint 980.
- Grid 3 thẻ có thể giữ 4/4/4 nếu nội dung còn đọc được; grid 4 thẻ thành 6/6.

Mobile:

- Frame 390.
- Margin 22, content 346, mỗi cột 12.33.
- Khối dài span 12; card đơn giản có thể span 6.
- Navigation chuyển thành menu thu gọn.
- Table giữ cuộn ngang trong frame, không làm tràn trang.
- Test thêm 320px để bắt lỗi typography.

5. Component properties

| Component | Properties bắt buộc |

| Button | `Variant`, `Size`, `State`, `Icon`, `Label`, `Disabled`, `Loading` |
| Field | `Type`, `State`, `Label`, `Hint`, `Error`, `Disabled` |
| Badge | `Tone`, `Label`, `Dot` |
| Notice | `Tone`, `Title`, `Body`, `Action` |
| Card | `Type`, `Padding`, `Hover`, `State` |
| Tabs | `Count`, `Active`, `Overflow` |
| KPI | `Tone`, `Value`, `Label`, `Delta` |
| Table row | `Status`, `Selected`, `Compact`, `Actions` |
| Dialog | `Type`, `Dangerous`, `Open` |
| Mascot | `Name`, `Size`, `Mood`, `Bubble` |
| Banner | `Variant`, `Paused`, `ReducedMotion` |

State values: `default`, `hover`, `focus`, `active`, `disabled`, `loading`, `invalid`, `empty`, `error`, `pending`, `success`.

6. Auto Layout

| Thành phần | Direction | Gap | Padding |

| Header | Horizontal | 8–16 | 0 22 |
| Button | Horizontal | 8 | 10 18 |
| Field | Vertical | 6 | 0 |
| Card | Vertical | 12–16 | 22 |
| Toolbar | Horizontal, wrap | 10 | 0 |
| KPI grid | Horizontal desktop / wrap | 18 | 0 |
| Table actions | Horizontal, wrap | 6 | 0 |
| Dialog footer | Horizontal, right | 10 | 14 22 |

Dùng “Fill container” cho form chính, “Hug contents” cho badge/button. Không dùng fixed width cho text nếu nội dung đa ngôn ngữ.

7. Naming & layer order

text
VS-06 / Đề kiểm tra / mobile
├── Header
│   ├── Logo
│   ├── Navigation
│   └── Account
├── Main
│   ├── PageTitle
│   ├── ExamLayout
│   │   ├── QuestionCard
│   │   └── TimerPanel
│   └── NavigationFooter
└── Footer


Tên component:

text
C / Button / Primary / Default
C / Field / Input / Invalid
C / Card / Course
C / Badge / Pending
C / Notice / Danger
C / Mascot / Shin


Không đặt “Rectangle 42”, “Group 7” trong bản bàn giao.

8. Prototype

| Trigger | Transition | Ghi chú |
| --- | --- | --- |
| Click CTA | Smart animate 180ms | Giữ scroll position nếu phù hợp |
| Open menu | Instant + overlay | Focus item đầu tiên |
| Close dialog | Dissolve 150ms | Trả focus về trigger |
| Form submit invalid | Instant | Giữ nguyên dữ liệu |
| Submit loading | Smart animate 150ms | Disable button |
| Login success | Navigate 300ms | Theo role/next |
| Toast success | Dissolve 2.5s | Không che nút quan trọng |
| Mobile menu | Slide in 180ms | Có overlay và nút đóng |

9. Ảnh tham chiếu

| Nhóm | Tệp | Cách dùng |

| Desktop | `assets/mockups/desktop/*.png` | Lock layer, opacity 70% khi dựng |
| Mobile | `assets/mockups/mobile/*.png` | So sánh breakpoint và nội dung |
| States | `assets/mockups/states/*.png` | Dựng variants |
| Brand | `assets/brand/*.svg` | Import vector, giữ tỉ lệ |
| Logo | `assets/brand/vectorspace-mark.svg` | Dùng trong component Brand |

Ảnh mockup dùng viewport 1440×1000 và 390×844. Ảnh không thay thế editable layer; chỉ dùng làm reference.

10. Canvas

Nếu dùng Canvas thay Figma:

- Tạo bố cục có overlay grid 12 cột.
- Gắn ảnh mockup làm background ở lớp “Reference”.
- Tạo layer component theo bảng CSV.
- Dùng connector có nhãn `UF-xx`.
- Đặt anchor ở nút/control, không gắn vào giữa card.
- Ghi chú mỗi nhánh lỗi bên cạnh frame, tránh làm rối đường success.

11. Checklist handoff

- Đủ 3 artboard và 2 mode màu.
- Token không hard-code.
- 25 frame đúng tên `VS-xx`.
- Grid 12 cột, gutter 18, margin 22.
- Component có đủ state.
- Prototype có nhánh lỗi và quay lại.
- Text tiếng Việt không bị cắt.
- Có trạng thái empty/loading/error.
- Ảnh tham chiếu đúng viewport.
- Reduced motion được ghi chú.
- Có trang chủ bàn giao `design-handoff.html`.
