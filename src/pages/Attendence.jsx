import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

function AttendancePage() {
    const { navigate, isLogin, students, setStudents } = useAppContext();
    if(!isLogin) {navigate("/login")}

    const [date, setDate] = useState('');
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [attendance, setAttendance] = useState({}); // { studentId: "Present"/"Absent" }

    // Handle attendance change
    const handleAttendanceChange = (id, status) => {
        setAttendance((prev) => ({ ...prev, [id]: status }));
    };

    // Submit handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const updatedStudents = students.map((s) => {
            if (s.className === selectedClass && s.section === selectedSection) {
                // initialize attendance array if not exists
                if (!s.attendance) s.attendance = [];

                // check if record for this date already exists
                const existingIndex = s.attendance.findIndex((rec) => rec.date === date);

                if (existingIndex >= 0) {
                    // update existing record
                    s.attendance[existingIndex].status = attendance[s.id] || "Absent";
                } else {
                    // add new record
                    s.attendance.push({ date, status: attendance[s.id] || "Absent" });
                }
            }
            return s;
        });

        setStudents(updatedStudents);
        alert("Attendance saved successfully!");
    };

    // Filter students by class and section
    const filteredStudents = students.filter(
        (s) => s.className === selectedClass && s.section === selectedSection
    );

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10 bg-gray-50 min-h-screen">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-xl rounded-lg p-8 border border-gray-200 max-w-3xl mx-auto space-y-6"
            >
                <h1 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
                    Attendance Page
                </h1>

                {/* Date Picker */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Select Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="border rounded-md p-2 w-full outline-indigo-500"
                        required
                    />
                </div>

                {/* Class Selector */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Select Class</label>
                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                        required
                    >
                        <option value="">-- Select Class --</option>
                        {[...Array(10)].map((_, i) => (
                            <option key={i + 1} value={(i + 1).toString()}>
                                {i + 1}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Section Selector */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Select Section</label>
                    <select
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                        className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                        required
                    >
                        <option value="">-- Select Section --</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                    </select>
                </div>

                {/* Student Attendance Table */}
                {selectedClass && selectedSection && (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300 mt-6">
                            <thead>
                                <tr className="bg-indigo-100 text-gray-700">
                                    <th className="border border-gray-300 px-4 py-2">ID</th>
                                    <th className="border border-gray-300 px-4 py-2">Name</th>
                                    <th className="border border-gray-300 px-4 py-2">Attendance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.length > 0 ? (
                                    filteredStudents.map((s) => (
                                        <tr key={s.id} className="hover:bg-gray-50">
                                            <td className="border border-gray-300 px-4 py-2">{s.id}</td>
                                            <td className="border border-gray-300 px-4 py-2">{s.name}</td>
                                            <td className="border border-gray-300 px-4 py-2">
                                                <select
                                                    value={attendance[s.id] || ""}
                                                    onChange={(e) =>
                                                        handleAttendanceChange(s.id, e.target.value)
                                                    }
                                                    className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
                                                >
                                                    <option value="">-- Select --</option>
                                                    <option value="Present">Present</option>
                                                    <option value="Absent">Absent</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="text-center text-gray-500 py-4 border border-gray-300"
                                        >
                                            No students found for this class & section
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-md font-semibold transition mt-6"
                >
                    Save Attendance
                </button>
            </form>
        </div>
    );
}

export default AttendancePage;
