// File: services/studentService.js
// Mục đích: Xử lý logic nghiệp vụ cho thực thể Sinh Viên trong Database

const Student = require('../models/student');

class StudentService {
    // Hàm lấy danh sách tất cả sinh viên
    static async layDanhSachTatCaSinhVien() {
        return await Student.findAll();
    }

    // Hàm lấy thông tin 1 sinh viên theo mã ID
    static async laySinhVienTheoId(id) {
        return await Student.findByPk(id);
    }

    // Hàm thêm mới 1 thông tin sinh viên vào cơ sở dữ liệu
    static async themSinhVienMoi(duLieuSinhVien) {
        return await Student.create(duLieuSinhVien);
    }

    // Hàm cập nhật sinh viên
    static async capNhatSinhVien(id, duLieuCanCapNhat) {
        const sinhVien = await Student.findByPk(id);
        if (!sinhVien) return null; // Không cập nhật được do không tìm thấy dữ liệu

        // Thực hiện lệnh cập nhật trong Model
        await sinhVien.update(duLieuCanCapNhat);
        return sinhVien;
    }

    // Hàm xóa bỏ vĩnh viễn sinh viên
    static async xoaSinhVien(id) {
        const sinhVien = await Student.findByPk(id);
        if (!sinhVien) return false; // Không xóa được

        // Thực hiện xóa vĩnh viễn (destroy)
        await sinhVien.destroy();
        return true;
    }
}

module.exports = StudentService;
