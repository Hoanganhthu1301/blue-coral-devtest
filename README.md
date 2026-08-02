# Blue Coral Frontend Developer Test

Dự án chuyển đổi giao diện từ thiết kế Figma thành website responsive bằng React và Vite.

Giao diện được xây dựng dựa trên thiết kế QTable, bao gồm thanh điều hướng, mega menu, Hero carousel, phần giới thiệu giải pháp và giao diện mobile tương ứng.

## Demo

- Local development: `http://localhost:5173`
- Figma design: [BC DevTest – Figma](https://www.figma.com/design/qgPExNiBMP4M3ndM1vUfio/BC-DevTest)

> Có thể cập nhật đường dẫn deploy tại đây sau khi đưa dự án lên Vercel hoặc Netlify.

## Công nghệ sử dụng

- React
- Vite
- JavaScript
- CSS Modules
- Manrope font
- Lucide React Icons
- Responsive Web Design
- Git và GitHub

Dự án không sử dụng thư viện carousel bên ngoài. Slider được xây dựng bằng React Hooks và CSS animation.

## Chức năng chính

### Header và Mega Menu

- Header cố định khi cuộn trang.
- Mega menu dành cho desktop.
- Menu hamburger toàn màn hình dành cho mobile.
- Menu mobile có các nhóm giải pháp, nút đăng nhập và nút sử dụng miễn phí.
- Khóa cuộn trang khi menu mobile đang mở.
- Hỗ trợ đóng menu bằng nút X và phím `Escape`.

### Hero Carousel

- Carousel gồm 4 slide.
- Tự động chuyển slide sau mỗi 5 giây.
- Chuyển slide bằng pagination.
- Dừng tự động chạy khi rê chuột vào Hero trên desktop.
- Chạy vòng lặp từ slide cuối về slide đầu.
- Hiệu ứng fade kết hợp trượt nhẹ.
- Nội dung mỗi slide được quản lý bằng một mảng dữ liệu riêng.
- Hỗ trợ desktop, tablet và mobile.

### Everything You Need

- Chuyển đổi giữa 3 nhóm giải pháp:
  - Ăn uống
  - Bán lẻ
  - Dịch vụ
- Nội dung thay đổi theo nhóm và mô hình kinh doanh đang được chọn.
- Desktop sử dụng tab điều hướng.
- Mobile sử dụng category dock và dropdown.
- Hiệu ứng chuyển nội dung mượt.
- Giao diện panel và preview responsive theo kích thước màn hình.

## Cấu trúc thư mục

```text
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.module.css
│   └── sections/
│       ├── Hero/
│       │   ├── Hero.jsx
│       │   └── Hero.module.css
│       └── Solutions/
│           ├── Solutions.jsx
│           └── Solutions.module.css
├── data/
│   ├── heroSlides.js
│   └── solutionsData.js
├── App.jsx
├── main.jsx
└── index.css