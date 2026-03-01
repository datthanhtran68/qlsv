// File: middlewares/validation.js
// Mục đích: Kiểm tra tính hợp lệ của dữ liệu đầu vào (Validation) trước khi gọi xuống Controller

const validateStudent = (req, res, next) => {
    const { msv, name, email, birthday } = req.body;
    let errors = [];

    // Kiểm tra biến mã sinh viên không được rỗng
    if (!msv || msv.trim() === '') {
        errors.push('Mã sinh viên không được để trống');
    }

    // Kiểm tra biến tên không được rỗng
    if (!name || name.trim() === '') {
        errors.push('Tên sinh viên không được để trống');
    }

    // Kiểm tra email không được rỗng và đúng cấu trúc định dạng @
    if (!email || email.trim() === '') {
        errors.push('Email không được để trống');
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Email không đúng định dạng');
        }
    }

    // Kiểm tra ngày sinh nếu có được truyền lên thì phải nhập đúng định dạng ngày tháng (YYYY-MM-DD)
    if (birthday) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(birthday)) {
            errors.push('Ngày sinh phải có định dạng YYYY-MM-DD');
        } else if (isNaN(new Date(birthday).getTime())) {
            errors.push('Ngày sinh không hợp lệ');
        }
    }

    // Nếu mảng errors có phần tử tức là có lỗi xảy ra, trả về lỗi 400 (Dữ liệu không hợp lệ)
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Dữ liệu đầu vào không hợp lệ",
            data: errors
        });
    }

    // Nếu không có lỗi, chuyển qua lệnh next() yêu cầu của phần tiếp theo
    next();
};

module.exports = {
    validateStudent
};
