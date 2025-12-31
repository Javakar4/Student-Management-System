import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

function AllStudents() {
    const { navigate, students } = useAppContext();

    const [searchName, setSearchName] = useState('');
    const [filterClass, setFilterClass] = useState('');
    const [filterSection, setFilterSection] = useState('');

    if (!students || students.length === 0) {
        return (
            <div className="flex items-center justify-center h-[70vh]">
                <p className="text-gray-500 text-xl">No students data available.</p>
            </div>
        );
    }

    const handleViewStudent = (id) => {
        navigate(`/allstudents/${id}`);
    };

    // Apply filters
    const filteredStudents = students.filter((s) => {
        const matchesName = s.name.toLowerCase().includes(searchName.toLowerCase());
        const matchesClass = filterClass ? s.className === filterClass : true;
        const matchesSection = filterSection ? s.section === filterSection : true;
        return matchesName && matchesClass && matchesSection;
    });

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10 bg-gradient-to-r from-indigo-50 to-purple-100 min-h-screen">
            <h1 className="text-4xl font-extrabold text-indigo-700 mb-10 text-center">
                Student Directory
            </h1>

            {/* Filter Bar */}
            <div className="bg-white shadow-md rounded-lg p-6 mb-10 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-between items-center">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    className="border rounded-md p-2 w-full sm:w-1/3 outline-indigo-500"
                />

                <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="border rounded-md p-2 w-full sm:w-1/4 outline-indigo-500 bg-white"
                >
                    <option value="">All Classes</option>
                    {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={(i + 1).toString()}>
                            Class {i + 1}
                        </option>
                    ))}
                </select>

                <select
                    value={filterSection}
                    onChange={(e) => setFilterSection(e.target.value)}
                    className="border rounded-md p-2 w-full sm:w-1/4 outline-indigo-500 bg-white"
                >
                    <option value="">All Sections</option>
                    <option value="A">Section A</option>
                    <option value="B">Section B</option>
                    <option value="C">Section C</option>
                </select>
            </div>

            {/* Student Cards */}
            {filteredStudents.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredStudents.map((s) => (
                        <div
                            key={s.id}
                            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition transform hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-indigo-600">{s.name}</h2>
                                <span className="text-sm bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md">
                                    Roll No: {s.rollNo}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-1">
                                <span className="font-medium">Class:</span> {s.className} • {s.section}
                            </p>
                            <p className="text-gray-600 mb-1">
                                <span className="font-medium">Age:</span> {s.age}
                            </p>
                            <p className="text-gray-600 mb-4">
                                <span className="font-medium">ID:</span> {s.id}
                            </p>
                            <button
                                onClick={() => handleViewStudent(s.id)}
                                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-semibold transition"
                            >
                                View Detail
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500 text-lg">No students match your filters.</p>
            )}
        </div>
    );
}

export default AllStudents;
