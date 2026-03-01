// File: models/student.js
// Mục đích: Định nghĩa model SinhVien, tương ứng với bảng 'students' trong database

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    msv: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    birthday: {
        type: DataTypes.DATEONLY // Chỉ lưu ngày tháng(DATE trong MySQL)
    },
    class: {
        type: DataTypes.STRING(100)
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false
    }
}, {
    tableName: 'students',    // Tên bảng trong database cụ thể
    timestamps: true,         // Bật tính năng tự động cập nhật thời gian
    createdAt: 'created_at',  // Cấu hình tên cột trong database cho lúc tạo
    updatedAt: 'updated_at'   // Cấu hình tên cột trong database cho lúc cập nhật
});

module.exports = Student;
