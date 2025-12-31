import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

function AddStudents() {
    const { navigate, isLogin, students, setStudents } = useAppContext();
    if(!isLogin) {return navigate("/login")}

    // State for form fields
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        id: '',
        marks: {
            math: 0,
            science: 0,
            english: 0,
            history: 0,
            computer: 0
        },
        address: '',
        phone: '',
        email: '',
        guardian: '',
        bloodGroup: '',
        gender: '',
        className: '',
        section: '',
        rollNo: ''
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Submit handler
    const handleSubmit = (e) => {
        e.preventDefault();
        setStudents([...students, formData]);
        alert('Student added successfully!');
        navigate('/allstudents'); // redirect to AllStudents page
    };

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10 bg-gray-50 min-h-screen">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-xl rounded-lg p-8 border border-gray-200 max-w-2xl mx-auto space-y-6"
            >
                <h1 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
                    Add Student
                </h1>

                {/* Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter student name"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Age</label>
                        <input
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            placeholder="Enter age"
                            type="number"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">ID</label>
                        <input
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            placeholder="Enter ID"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Roll No</label>
                        <input
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleChange}
                            placeholder="Enter roll number"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>
                </div>

                {/* Additional Info */}
                <h2 className="text-xl font-semibold text-indigo-500">Additional Info</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Address</label>
                        <input
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter address"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Phone</label>
                        <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            type="email"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Guardian</label>
                        <input
                            name="guardian"
                            value={formData.guardian}
                            onChange={handleChange}
                            placeholder="Enter guardian name"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Blood Group</label>
                        <input
                            name="bloodGroup"
                            value={formData.bloodGroup}
                            onChange={handleChange}
                            placeholder="Enter blood group"
                            className="border rounded-md p-2 w-full outline-indigo-500"
                        />
                    </div>

                    {/* Gender Dropdown */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Gender</label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Class Dropdown */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Class</label>
                        <select
                            name="className"
                            value={formData.className}
                            onChange={handleChange}
                            className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                        >
                            <option value="">Select class</option>
                            {[...Array(10)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {i + 1}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Section Dropdown */}
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Section</label>
                        <select
                            name="section"
                            value={formData.section}
                            onChange={handleChange}
                            className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                        >
                            <option value="">Select section</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                        </select>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-md font-semibold transition"
                >
                    Add Student
                </button>
            </form>
        </div>
    );
}

export default AddStudents;
