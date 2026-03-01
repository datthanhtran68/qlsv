// File: src/services/studentService.js
import axios from 'axios';

// Thay đổi URL nếu backend cấu hình PORT khác
const API_URL = 'http://localhost:3000/api/students';

// Lấy danh sách toàn bộ sinh viên
export const getAllStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Lấy thông tin 1 sinh viên theo id
export const getStudentById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Thêm sinh viên mới
export const createStudent = async (studentData) => {
    const response = await axios.post(API_URL, studentData);
    return response.data;
};

// Cập nhật thông tin sinh viên
export const updateStudent = async (id, studentData) => {
    const response = await axios.put(`${API_URL}/${id}`, studentData);
    return response.data;
};

// Xóa sinh viên
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
