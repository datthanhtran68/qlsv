// File: config/database.js
// Mục đích: Cấu hình kết nối tới cơ sở dữ liệu MySQL sử dụng Sequelize

const { Sequelize } = require('sequelize');
require('dotenv').config();

// Khởi tạo đối tượng Sequelize với các thông tin môi trường
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false // Tắt log câu lệnh SQL ra console cho dễ nhìn
    }
);

module.exports = sequelize;
