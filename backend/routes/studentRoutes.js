// File: routes/studentRoutes.js
// Mục đích: Định nghĩa các đường dẫn API (Router) cho chức năng quản lý sinh viên

const express = require('express');
const router = express.Router();
const StudentController = require('../controllers/studentController');
const { validateStudent } = require('../middlewares/validation');

// Lấy danh sách tất cả sinh viên
router.get('/', StudentController.layTatCaSinhVien);

// Lấy 1 sinh viên theo id
router.get('/:id', StudentController.layChiTietSinhVien);

// Thêm sinh viên mới (Yêu cầu phải validate dữ liệu trước qua middleware)
router.post('/', validateStudent, StudentController.themSinhVienMoi);

// Cập nhật thông tin sinh viên (Yêu cầu phải validate dữ liệu trước)
router.put('/:id', validateStudent, StudentController.capNhatSinhVien);

// Xóa sinh viên
router.delete('/:id', StudentController.xoaSinhVien);

module.exports = router;
