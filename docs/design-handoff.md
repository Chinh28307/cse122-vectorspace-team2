# Gói bàn giao thiết kế — VectorSpace

**Dự án:** CSE122 · Nhóm 3  
**Phiên bản:** v1.2 · 26/11/2026  
**Cổng xem nhanh:** [design-handoff.html](../design-handoff.html)

Gói này gồm sơ đồ, luồng, kiểm kê màn hình, wireframe, mockup thật, bản responsive, component, trạng thái và bảng CSV để dựng lại trong Figma/Canvas.

## 1. Kết quả bàn giao

| Hạng mục | Số lượng | Nội dung |
| --- | ---: | --- |
| Màn hình | 25 | VS-01…VS-25, đúng route thực tế |
| Luồng người dùng | 14 | UF-01…UF-14, có nhánh lỗi |
| Component tối thiểu | 28 | CMP-01…CMP-28 |
| Trạng thái | 20 | Loading, empty, error, pending, success… |
| Mockup desktop | 25 | 1440×1000 |
| Mockup mobile | 25 | 390×844 |
| Mockup dark mode | 8 | 4 màn hình × desktop/mobile |
| Bảng trạng thái | 2 | Desktop + mobile |
| SVG brand | 6 | Logo + Shin, Bút Chì, Kazama, Nene, Bo |
| CSV | 6 | Screens, flows, components, states, layouts, tokens |

Tổng cộng **60 ảnh PNG** và **6 ảnh SVG** trong `assets/`.

Bản v1.2 bổ sung hero 3D với bốn preset biến đổi, thẻ tính năng minh họa bằng hình toán, heading Be Vietnam Pro, banner có lớp họa tiết và chuyển động tinh tế hơn; mockup trang chủ đã được chụp lại.

## 2. Tài liệu chính

| Tệp | Nội dung | Khi nào dùng |
| --- | --- | --- |
| [sitemap.md](sitemap.md) | Mermaid sitemap, route tree, menu, redirect | Xác nhận cấu trúc và điều hướng |
| [user-flows.md](user-flows.md) | 14 luồng chi tiết | Prototype và kiểm thử nghiệp vụ |
| [screen-list.md](screen-list.md) | Bảng 25 màn hình | Lập kế hoạch frame |
| [wireframes.md](wireframes.md) | Wireframe 12 cột, kích thước, span | Dựng khung Figma/Canvas |
| [components.md](components.md) | Component, token, accessibility | Tạo component library |
| [states.md](states.md) | Ma trận trạng thái và copy mẫu | Tạo variants |
| [figma-canvas-guide.md](figma-canvas-guide.md) | Cách import, variables, Auto Layout | Chuyển tài liệu thành file thiết kế |
| [state-board.html](state-board.html) | Bảng trạng thái trực quan | Xem/chụp mẫu component |

## 3. Ảnh tham chiếu

| Thư mục | Quy ước |
| --- | --- |
| `assets/mockups/desktop/` | `<route>-desktop.png`, 1440×1000 |
| `assets/mockups/mobile/` | `<route>-mobile.png`, 390×844 |
| `assets/mockups/dark/` | `<route>-dark-desktop.png` hoặc `-dark-mobile.png` |
| `assets/mockups/states/` | `state-board-desktop.png`, `state-board-mobile.png` |
| `assets/brand/` | `vectorspace-mark.svg`, `shin.svg`, `pencil.svg`, `kazama.svg`, `nene.svg`, `bo.svg` |

Ảnh được chụp từ website chạy thật bằng headless Chrome, không phải mockup dựng lại. Dữ liệu demo được seed theo vai trò; không chứa dữ liệu cá nhân thật.

## 4. Bảng CSV

| Tệp | Số dòng dữ liệu | Cột chính |
| --- | ---: | --- |
| [screens.csv](tables/screens.csv) | 25 | ID, file, role, pattern, layout, state, image |
| [user-flows.csv](tables/user-flows.csv) | 14 | ID, start/end, error branches, data |
| [components.csv](tables/components.csv) | 28 | Class, variants, states, size, usage |
| [states.csv](tables/states.csv) | 20 | Visual, copy, behavior, accessibility |
| [grid-layouts.csv](tables/grid-layouts.csv) | 18 | Columns, gutter, breakpoint, max-width |
| [design-tokens.csv](tables/design-tokens.csv) | 51 | Light/dark, variable, usage |

UTF-8, dấu phẩy phân cách cột. Có thể mở trực tiếp trong Excel hoặc import plugin CSV-to-Figma.

## 5. Hệ thống 12 cột

- Token: `--grid-columns: 12`.
- Gutter: 18px.
- Container max-width: 1180px; padding ngang: 22px.
- Content desktop: 1136px; mỗi cột: 78.17px.
- Grid dùng `repeat(12, minmax(0, 1fr))`, không dùng flex giả lập grid.
- Hero: 6/6; sidebar: 8/4 hoặc 9/3; navigation: 3/9; grading: 6/6.
- Mobile vẫn giữ 12 cột và đổi span, không thay bằng lưới 1 cột tùy tiện.
- Các selector responsive dùng độ ưu tiên tương đương selector gốc để tránh split không stack.

## 6. Kết quả kiểm thử

| Hạng mục | Kết quả |
| --- | --- |
| 25 màn hình × 5 viewport | **125/125 đạt** |
| Viewport | 1440, 1280, 980, 768, 390 |
| Grid hiển thị | 12 cột ở mọi grid được kiểm tra |
| Tràn ngang | Không có ở 125 tổ hợp |
| JavaScript exception | Không có ở 125 tổ hợp |
| Route/redirect | Đúng vai trò ở cả 4 nhóm |
| Mockup | 25 desktop + 25 mobile hoàn tất |
| Dark mode | 8 ảnh hoàn tất |
| State board mobile | Đã sửa span 12 và không tràn ngang |
| Cú pháp, link, CSV, ảnh, kích thước PNG | **85/85 kiểm tra đạt** |
| Backup/restore JSON trước đó | 21/21 kiểm thử đạt |
| Nâng cấp giao diện v1.2 | 13/13 kiểm tra preset, responsive, dark mode và reduced motion đạt |

Phép đo chỉ tính grid `display:grid` có kích thước hiển thị; header flex và panel ẩn width 0 không bị tính nhầm.

## 7. Quy ước bàn giao Figma/Canvas

- Frame: `VS-xx / tên màn hình / desktop|tablet|mobile`.
- Component: `C / tên / variant / state`.
- Layout grid: 12 cột, gutter 18, margin 22.
- Variables: `color/*`, `space/*`, `radius/*`, `type/*`, `grid/*`.
- Layer: Header, Main, Section, Card, Footer.
- Prototype: dùng mã UF và giữ nhánh lỗi.
- Ảnh tham chiếu đặt opacity 70% ở lớp lock.

Chi tiết tại [figma-canvas-guide.md](figma-canvas-guide.md).

## 8. Checklist nghiệm thu

- [x] Có sơ đồ trang và cây route.
- [x] Có luồng người dùng theo vai trò.
- [x] Có bảng kiểm kê 25 màn hình.
- [x] Có wireframe và thước đo 12 cột.
- [x] Có mockup desktop thật.
- [x] Có bản responsive mobile thật.
- [x] Có hướng dẫn component tối thiểu.
- [x] Có trạng thái tải/rỗng/lỗi/chờ/thành công.
- [x] Có bảng CSV cho Figma/Canvas.
- [x] Có nhân vật SVG độc lập.
- [x] Có bản dark mode tham chiếu.
- [x] Không tràn ngang ở 125 tổ hợp kiểm tra.

## 9. Lưu ý

- Đây là frontend tĩnh dùng `localStorage`, không phải hệ thống production.
- Mật khẩu demo chỉ dùng để kiểm thử giao diện.
- Ảnh là tài liệu tham chiếu; cần dựng editable layer để chỉnh sửa lâu dài.
- Khi thay token hoặc thêm màn hình, cập nhật đồng thời CSV, mockup và mã VS/UF/ST.
