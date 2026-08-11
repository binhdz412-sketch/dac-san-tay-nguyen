# Dự Án Đặc Sản Tây Nguyên

Trang web giới thiệu các sản phẩm đặc sản đặc trưng của vùng đất Tây Nguyên.

## Cấu trúc thư mục

```text
dac-san-tay-nguyen/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   └── products.json
├── docs/
│   └── requirements.md
├── index.html
├── README.md
├── .gitignore
└── package.json
```

## Hướng dẫn chạy dự án

1. Tải hoặc `git clone` repository về máy.
2. Mở dự án bằng Visual Studio Code (hoặc trình soạn thảo tương đương).
3. Sử dụng extension **Live Server** trong VS Code để chạy file `index.html` (để tránh lỗi CORS khi `fetch` file JSON).