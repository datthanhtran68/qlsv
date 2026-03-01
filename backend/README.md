# NodeJS Backend Quản Lý Sinh Viên

Dự án backend API Quản lý sinh viên viết bằng NodeJS, Express, Sequelize và MySQL.

## Cấu trúc thư mục của Project

```
backend/
├── config/
│   └── database.js         # Cấu hình kết nối cơ sở dữ liệu MySQL bằng Sequelize
├── controllers/
│   └── studentController.js# Quản lý luồng xử lý HTTP (Request/Response)
├── services/
│   └── studentService.js   # Logic thao tác xử lý vào trong database
├── models/
│   └── student.js          # Định nghĩa bảng database (Schema)
├── routes/
│   └── studentRoutes.js    # Định nghĩa các link URL (Endpoints API)
├── middlewares/
│   └── validation.js       # Middleware kiểm tra dữ liệu input (Validation) trước khi xử lý
├── .env                    # Biến file cấu hình môi trường bảo mật
├── app.js                  # Tệp chạy chính cho server
└── package.json            # Chứa thông tin các thư viện tải về
```

## Các lệnh chạy dự án

- **Cài đặt thư viện:** `npm install`
- **Mở máy chủ (hiện tượng log):** `npm run dev` hoặc `npm start`
