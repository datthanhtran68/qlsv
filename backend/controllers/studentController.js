// File: controllers/studentController.js
// Mục đích: Quản lý các luồng xử lý yêu cầu (Request) và phản hồi (Response) HTTP

const StudentService = require('../services/studentService');

class StudentController {
    // Xử lý luồng lấy tất cả sinh viên
    static async layTatCaSinhVien(req, res) {
        try {
            const danhSach = await StudentService.layDanhSachTatCaSinhVien();
            return res.status(200).json({
                success: true,
                message: "Lấy danh sách sinh viên thành công",
                data: danhSach
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Lỗi server: " + error.message,
                data: null
            });
        }
    }

    // Xử lý luồng lấy chi tiết 1 sinh viên dựa vào ID
    static async layChiTietSinhVien(req, res) {
        try {
            const id = req.params.id; // Lấy tham số id trên đường dẫn URL
            const sinhVien = await StudentService.laySinhVienTheoId(id);

            // Kiểm tra và báo lỗi khi nhập id sai (không tìm thấy)
            if (!sinhVien) {
                return res.status(404).json({
                    success: false,
                    message: "Không tìm thấy sinh viên có ID " + id,
                    data: null
                });
            }

            // Trả về dữ liệu tìm thấy
            return res.status(200).json({
                success: true,
                message: "Lấy thông tin sinh viên thành công",
                data: sinhVien
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Lỗi server: " + error.message,
                data: null
            });
        }
    }

    // Xử lý luồng thêm mới dữ liệu sinh viên
    static async themSinhVienMoi(req, res) {
        try {
            const duLieuSinhVien = req.body;
            const sinhVienMoi = await StudentService.themSinhVienMoi(duLieuSinhVien);

            return res.status(201).json({
                success: true,
                message: "Thêm mới sinh viên thành công",
                data: sinhVienMoi
            });
        } catch (error) {
            // Bao gồm lỗi như trùng lặp thông tin tuỳ thuộc vào database
            return res.status(500).json({
                success: false,
                message: "Lỗi server khi thêm sinh viên: " + error.message,
                data: null
            });
        }
    }

    // Xử lý luồng cập nhật thông tin cho 1 sinh viên hiện có
    static async capNhatSinhVien(req, res) {
        try {
            const id = req.params.id;
            const duLieuCanCapNhat = req.body;

            const sinhVienCapNhat = await StudentService.capNhatSinhVien(id, duLieuCanCapNhat);

            // Trả về lỗi 404 giống lấy chi tiết
            if (!sinhVienCapNhat) {
                return res.status(404).json({
                    success: false,
                    message: "Không tìm thấy sinh viên để cập nhật",
                    data: null
                });
            }

            return res.status(200).json({
                success: true,
                message: "Cập nhật thông tin sinh viên thành công",
                data: sinhVienCapNhat
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Lỗi server khi cập nhật: " + error.message,
                data: null
            });
        }
    }

    // Xử lý luồng yêu cầu xóa sinh viên 
    static async xoaSinhVien(req, res) {
        try {
            const id = req.params.id;
            const ketQuaXoa = await StudentService.xoaSinhVien(id);

            // Kiểm tra id có hợp lệ để xóa hay không
            if (!ketQuaXoa) {
                return res.status(404).json({
                    success: false,
                    message: "Không tìm thấy sinh viên để xóa",
                    data: null
                });
            }

            return res.status(200).json({
                success: true,
                message: "Xóa sinh viên thành công",
                data: null
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Lỗi server khi xóa: " + error.message,
                data: null
            });
        }
    }
}

module.exports = StudentController;
