# Personal Portfolio Landing Page

Portfolio cá nhân của Nguyễn Hoàng Minh, Software Developer định hướng Front-end, Java Web và AI automation. Website được xây dựng theo dạng static landing page, tập trung vào UI hiện đại, responsive tốt, semantic HTML, accessibility và khả năng deploy trực tiếp lên Vercel.

Link: portfolio-minh-five.vercel.app

## Features

- Single Page Portfolio với smooth scrolling.
- Navbar sticky, glass effect, active state theo scroll và mobile menu.
- Hero chuyên nghiệp với typing effect, CTA tải CV và social links.
- About, Statistics, Skills, Tech Stack, Services, Projects, Education, Experience, Certificates, Achievements, Contact và Footer.
- Dark mode/light mode với lưu lựa chọn bằng `localStorage`.
- Counter animation, progress bar animation, AOS scroll reveal và back-to-top.
- Contact form front-end validation.
- SEO meta, Open Graph, Twitter Card, favicon và semantic HTML.
- Responsive cho desktop, laptop, tablet và mobile.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript ES6
- Font Awesome
- Google Fonts Inter
- AOS
- Typed.js

## Folder Structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
├── images/
│   ├── avatar.svg
│   ├── about-portrait.svg
│   └── projects/
│       ├── fashion-ai-chatbot.svg
│       ├── news-management.svg
│       └── inventory-system.svg
├── icons/
│   └── favicon.svg
├── assets/
│   └── nguyen-hoang-minh-cv.html
└── README.md
```

## Installation

Không cần cài đặt dependency hoặc NodeJS. Project chạy trực tiếp bằng trình duyệt vì toàn bộ source code là HTML, CSS và JavaScript tĩnh.

## Run Local

Mở file `index.html` trực tiếp trong trình duyệt hoặc dùng một static server bất kỳ nếu muốn kiểm thử route và cache giống môi trường deploy.

## Deploy Vercel

1. Đăng nhập Vercel.
2. Import repository chứa project này.
3. Chọn framework preset là `Other`.
4. Để trống build command.
5. Output directory giữ mặc định là thư mục root.
6. Deploy.

## License

MIT License. Có thể sử dụng, chỉnh sửa và phát triển tiếp cho portfolio cá nhân.
