// File: src/components/StudentForm.jsx
import React, { useState, useEffect } from 'react';

const StudentForm = ({ currentStudent, onSubmit, onCancel, isOpen }) => {
    // state luu thong tin sinh vien
    const [formData, setFormData] = useState({
        msv: '',
        name: '',
        birthday: '',
        class: '',
        email: ''
    });

    // chay khi mo form hoac khi bam sua ng khac
    useEffect(() => {
        if (currentStudent) {
            setFormData({
                msv: currentStudent.msv || '',
                name: currentStudent.name || '',
                // chi lay phan ngay thang thoi
                birthday: currentStudent.birthday ? new Date(currentStudent.birthday).toISOString().split('T')[0] : '',
                class: currentStudent.class || '',
                email: currentStudent.email || ''
            });
        } else {
            // reset form cho them moi
            setFormData({ msv: '', name: '', birthday: '', class: '', email: '' });
        }
    }, [currentStudent, isOpen]);

    // ko mo thi an di
    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // ktra rng
        if (!formData.msv || !formData.name || !formData.email) {
            alert('MSV, Tên và Email không được để trống');
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50" onClick={onCancel}>
            {/* ngan cho click ban ngoai ko lam tat modal */}
            <div className="bg-white p-5 rounded border border-gray-300 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-lg font-bold mb-4 text-blue-600">
                    {currentStudent ? 'Sửa thông tin sv' : 'Thêm sinh viên mới'}
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div>
                        <label className="block text-sm mb-1 text-gray-700">Mã sv *</label>
                        <input type="text" name="msv" value={formData.msv} onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm mb-1 text-gray-700">Họ tên *</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm mb-1 text-gray-700">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm mb-1 text-gray-700">Ngày sinh</label>
                        <input type="date" name="birthday" value={formData.birthday} onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm mb-1 text-gray-700">Lớp</label>
                        <input type="text" name="class" value={formData.class} onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none text-sm" />
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                            Hủy
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                            Lưu
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentForm;
