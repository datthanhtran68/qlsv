// File: src/components/StudentItem.jsx
import React from 'react';

const StudentItem = ({ student, index, onEdit, onDelete }) => {
    const handleDelete = () => {
        // hoi ng dung trc khi xoa
        if (window.confirm('Có chắc chắn muốn xóa sinh viên này không?')) {
            onDelete(student.id);
        }
    };

    return (
        <tr className="border-b border-gray-200 hover:bg-gray-100 bg-white even:bg-gray-50 text-gray-800">
            <td className="py-2 px-3 text-center border-r border-gray-200">{index + 1}</td>
            <td className="py-2 px-3 border-r border-gray-200">{student.msv}</td>
            <td className="py-2 px-3 border-r border-gray-200">{student.name}</td>
            <td className="py-2 px-3 border-r border-gray-200">{student.birthday ? new Date(student.birthday).toLocaleDateString() : ''}</td>
            <td className="py-2 px-3 border-r border-gray-200">{student.class}</td>
            <td className="py-2 px-3 border-r border-gray-200">{student.email}</td>
            <td className="py-2 px-3 flex justify-center gap-2">
                <button
                    onClick={() => onEdit(student)}
                    className="bg-yellow-100 text-black px-3 py-1 rounded text-sm hover:bg-yellow-200 border border-yellow-200"
                >
                    Sửa
                </button>
                <button
                    onClick={handleDelete}
                    className="bg-red-400 text-white px-3 py-1 rounded text-sm hover:bg-red-500"
                >
                    Xóa
                </button>
            </td>
        </tr>
    );
};

export default StudentItem;
