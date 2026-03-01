// File: src/components/StudentList.jsx
import React, { useState, useEffect } from 'react';
import StudentItem from './StudentItem';
import StudentForm from './StudentForm';
import { getAllStudents, createStudent, updateStudent, deleteStudent } from '../services/studentService';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);

    // quan ly thong bao goc tren
    const [notify, setNotify] = useState({ show: false, msg: '', type: '' });

    // quan ly pop up
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    // lay dan sach tu api
    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await getAllStudents();
            if (res.success) {
                setStudents(res.data);
            } else {
                showNotify(res.message, 'error');
            }
        } catch (err) {
            showNotify('Lỗi kết nối api', 'error');
        } finally {
            setLoading(false);
        }
    };

    // chay khi mo trang len 
    useEffect(() => {
        fetchStudents();
    }, []);

    // ham nay de the hien thong bao goc
    const showNotify = (msg, type) => {
        setNotify({ show: true, msg, type });
        // doi 3 giay thi tat thong bao di
        setTimeout(() => setNotify({ show: false, msg: '', type: '' }), 3000);
    };

    // mo bang de them ng moi
    const handleAddClick = () => {
        setEditingStudent(null);
        setIsFormOpen(true);
    };

    // mo bang sua
    const handleEditClick = (student) => {
        setEditingStudent(student);
        setIsFormOpen(true);
    };

    // bam luu de luoc vao
    const handleFormSubmit = async (formData) => {
        try {
            setLoading(true);
            if (editingStudent) {
                const res = await updateStudent(editingStudent.id, formData);
                if (res.success) {
                    showNotify('Sửa thành công', 'success');
                    setIsFormOpen(false); // dong modal
                    fetchStudents(); // call lai ds
                } else {
                    showNotify(res.message, 'error');
                }
            } else {
                const res = await createStudent(formData);
                if (res.success) {
                    showNotify('Thêm thành công', 'success');
                    setIsFormOpen(false); // dong modal
                    fetchStudents(); // call lai ds
                } else {
                    showNotify(res.message, 'error');
                }
            }
        } catch (err) {
            showNotify('Lỗi api khi lưu', 'error');
        } finally {
            setLoading(false);
        }
    };

    // xoa ng dung
    const handleDelete = async (id) => {
        try {
            setLoading(true);
            // goi api xoa
            const res = await deleteStudent(id);
            if (res.success) {
                showNotify('Đã xóa thành công', 'success');
                fetchStudents();
            } else {
                showNotify(res.message, 'error');
            }
        } catch (err) {
            showNotify('Lỗi khi xóa', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-5 max-w-5xl mx-auto font-sans bg-white relative mt-5 mb-10 border border-gray-200">
            {/* cai thong bao tren goc man hinh ne */}
            {notify.show && (
                <div className={`fixed top-5 right-5 p-3 px-5 border rounded shadow-md z-50 text-sm font-medium ${notify.type === 'success'
                    ? 'bg-green-100 text-green-700 border-green-300'
                    : 'bg-red-100 text-red-700 border-red-300'
                    }`}>
                    {notify.msg}
                </div>
            )}

            <div className="flex justify-between items-center mb-5 pb-3 border-b border-gray-200">
                <h1 className="text-xl text-blue-600 font-bold uppercase">Quản lý sinh viên</h1>
                <button
                    onClick={handleAddClick}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm transition"
                >
                    + Thêm sinh viên
                </button>
            </div>

            {loading && <div className="mb-3 text-blue-500 font-medium text-sm">Đang tải... mong ban doi ty...</div>}

            <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead className="bg-blue-100 text-blue-800 text-left">
                    <tr>
                        <th className="border border-gray-300 px-3 py-2 text-center w-12">STT</th>
                        <th className="border border-gray-300 px-3 py-2">MSV</th>
                        <th className="border border-gray-300 px-3 py-2">Họ tên</th>
                        <th className="border border-gray-300 px-3 py-2">Ngày sinh</th>
                        <th className="border border-gray-300 px-3 py-2">Lớp</th>
                        <th className="border border-gray-300 px-3 py-2">Email</th>
                        <th className="border border-gray-300 px-3 py-2 text-center w-40">Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {students.length > 0 ? (
                        students.map((st, i) => (
                            <StudentItem
                                key={st.id}
                                student={st}
                                index={i}
                                onEdit={handleEditClick}
                                onDelete={handleDelete}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center py-6 border border-gray-300 text-gray-500 text-sm">
                                Chua co dl trong db
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Form modal nhap data, no se auto an di nếu bien isOpen=false */}
            <StudentForm
                isOpen={isFormOpen}
                currentStudent={editingStudent}
                onSubmit={handleFormSubmit}
                onCancel={() => setIsFormOpen(false)}
            />
        </div>
    );
};

export default StudentList;
