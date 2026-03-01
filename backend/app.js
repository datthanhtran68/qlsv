// File: app.js
// Mục đích: Tệp chính để khởi động ứng dụng trung tâm của dự án backend

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const studentRoutes = require('./routes/studentRoutes');

// Khởi tạo app bằng công nghệ Express
const app = express();

// --- Bắt đầu cấu hình Middleware ---

// Cho phép bảo mật CORS để frontend (như React/Angular/Vue...) có thể gọi đến API
app.use(cors());

// Hỗ trợ nhận dữ liệu ở định dạng phổ biến nhất là JSON
app.use(express.json());

// Hỗ trợ nhận dữ liệu truyền qua form (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// --- Kết thúc cấu hình Middleware ---

// Định nghĩa Route cơ bản để kiểm tra Server chạy
app.get('/', (req, res) => {
    res.json({ message: "Chào mừng đến với API Quản Lý Sinh Viên" });
});

// Kết nối Router quản lý sinh viên
// Tất cả các URL trong studentRoutes sẽ có tiền tố là /api/students được đặt sẵn
app.use('/api/students', studentRoutes);

// Khởi chạy kết nối Database vào Sequelize và bật Server
const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('Kết nối database thành công!');
        // Bật server Express chạy ở cổng PORT sau khi cơ sở dữ liệu đã sẵn sàng
        app.listen(PORT, () => {
            console.log(`Server NodeJS Backend đang chạy trên cổng ${PORT}`);
            console.log(`Link test API cấu hình: http://localhost:${PORT}/api/students`);
        });
    })
    .catch(error => {
        console.error('Không thể kết nối vào MySQL database (Hãy kiểm tra lại thông tin cài đặt DB):', error);
    });
