import React from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function ViewDetailStudent() {
    const { id } = useParams();
    const { students } = useAppContext();

    if (!students || students.length === 0) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-gray-500 text-xl">No students data available.</p>
            </div>
        );
    }

    const student = students.find((s) => s.id.toString() === id);

    if (!student) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-red-500 text-xl">Student not found!</p>
            </div>
        );
    }

    // Calculate total marks if not stored
    const totalMarks =
        student.totalMarks ??
        Object.values(student.marks).reduce((sum, val) => sum + (Number(val) || 0), 0);

    const averagePercentage = (totalMarks / Object.keys(student.marks).length).toFixed(2);

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10 bg-gradient-to-r from-indigo-50 to-purple-100 min-h-screen">
            <div className="bg-white shadow-2xl rounded-xl p-10 border border-gray-200 max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-24 h-24 rounded-full bg-indigo-200 flex items-center justify-center text-3xl font-bold text-indigo-700 shadow-md">
                        {student.name.charAt(0)}
                    </div>
                    <h1 className="text-4xl font-extrabold text-indigo-600 mt-4">
                        {student.name}
                    </h1>
                    <p className="text-gray-500">ID: {student.id} • Roll No: {student.rollNo}</p>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="bg-indigo-50 p-4 rounded-lg shadow-sm">
                        <p className="text-gray-700"><span className="font-semibold">Age:</span> {student.age}</p>
                        <p className="text-gray-700"><span className="font-semibold">Gender:</span> {student.gender}</p>
                        <p className="text-gray-700"><span className="font-semibold">Blood Group:</span> {student.bloodGroup}</p>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-lg shadow-sm">
                        <p className="text-gray-700"><span className="font-semibold">Class:</span> {student.className}</p>
                        <p className="text-gray-700"><span className="font-semibold">Section:</span> {student.section}</p>
                        <p className="text-gray-700"><span className="font-semibold">Guardian:</span> {student.guardian}</p>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-lg shadow-sm">
                        <p className="text-gray-700"><span className="font-semibold">Phone:</span> {student.phone}</p>
                        <p className="text-gray-700"><span className="font-semibold">Email:</span> {student.email}</p>
                        <p className="text-gray-700"><span className="font-semibold">Address:</span> {student.address}</p>
                    </div>
                </div>

                {/* Marks */}
                <h2 className="text-2xl font-semibold text-indigo-500 mb-4">Marks</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                    {Object.entries(student.marks).map(([subject, score]) => (
                        <div key={subject} className="bg-purple-50 p-3 rounded-lg shadow-sm text-center">
                            <p className="text-gray-600 capitalize">{subject}</p>
                            <p className="text-xl font-bold text-indigo-700">{score}</p>
                        </div>
                    ))}
                </div>

                {/* Total Marks */}
                <div className="bg-green-50 p-4 rounded-lg shadow-md mb-8 text-center">
                    <p className="text-lg font-semibold text-gray-700">Total Marks</p>
                    <p className="text-2xl font-bold text-green-600">{totalMarks}</p>
                    <p className="text-sm text-gray-500">Average: {averagePercentage}%</p>
                </div>

                {/* Attendance */}
                <h2 className="text-2xl font-semibold text-indigo-500 mb-4">Attendance</h2>
                {student.attendance && student.attendance.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-gray-300 rounded-lg shadow-sm">
                            <thead>
                                <tr className="bg-indigo-100 text-gray-700">
                                    <th className="border border-gray-300 px-4 py-2">Date</th>
                                    <th className="border border-gray-300 px-4 py-2">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {student.attendance.map((rec, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="border border-gray-300 px-4 py-2">{rec.date}</td>
                                        <td className="border border-gray-300 px-4 py-2">{rec.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-500">No attendance records yet.</p>
                )}
            </div>
        </div>
    );
}

export default ViewDetailStudent;
