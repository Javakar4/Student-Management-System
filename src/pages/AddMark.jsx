import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function AddMark() {
  const { isLogin, students, setStudents } = useAppContext();
  const navigate = useNavigate();
  if(!isLogin) return navigate("/login")

  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [marks, setMarks] = useState({
    math: 0,
    science: 0,
    english: 0,
    history: 0,
    computer: 0
  });

  // Filter students by class and section
  const filteredStudents = students.filter(
    (s) => s.className === selectedClass && s.section === selectedSection
  );

  // Handle student selection
  const handleSelectStudent = (e) => {
    const id = e.target.value;
    setSelectedId(id);

    const student = students.find((s) => s.id.toString() === id);
    if (student) {
      setMarks(student.marks || {
        math: 0,
        science: 0,
        english: 0,
        history: 0,
        computer: 0
      });
    }
  };

  // Handle marks input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setMarks((prev) => ({ ...prev, [name]: value }));
  };

  // Calculate total marks
  const calculateTotalMarks = (marksObj) =>
    Object.values(marksObj).reduce((sum, val) => sum + (Number(val) || 0), 0);

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedId) {
      alert('Please select a student first!');
      return;
    }

    const totalMarks = calculateTotalMarks(marks);

    const updatedStudents = students.map((s) =>
      s.id.toString() === selectedId ? { ...s, marks, totalMarks } : s
    );

    setStudents(updatedStudents);
    alert('Marks updated successfully!');
    navigate('/allstudents');
  };

  const selectedStudent = students.find((s) => s.id.toString() === selectedId);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10 bg-gray-50 min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-lg p-8 border border-gray-200 max-w-2xl mx-auto space-y-6"
      >
        <h1 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
          Add / Update Marks
        </h1>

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

        {/* Student Selector */}
        {selectedClass && selectedSection && (
          <div>
            <label className="block text-gray-700 font-medium mb-1">Select Student</label>
            <select
              value={selectedId}
              onChange={handleSelectStudent}
              className="border rounded-md p-2 w-full outline-indigo-500 bg-white"
              required
            >
              <option value="">-- Choose a student --</option>
              {filteredStudents.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (Roll No: {s.rollNo})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Show existing marks summary */}
        {selectedStudent && (
          <div className="bg-indigo-50 p-4 rounded-lg shadow mb-6">
            <h2 className="text-lg font-semibold text-indigo-600 mb-2">Current Marks</h2>
            <ul className="grid grid-cols-2 gap-2 text-gray-700">
              {Object.entries(selectedStudent.marks).map(([subject, score]) => (
                <li key={subject} className="capitalize">
                  {subject}: <span className="font-bold">{score}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-gray-600">
              Total: <span className="font-bold">{selectedStudent.totalMarks || 0}</span>
            </p>
          </div>
        )}

        {/* Marks Form */}
        {selectedId && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {['math', 'science', 'english', 'history', 'computer'].map((subject) => (
              <div key={subject}>
                <label className="block text-gray-700 font-medium mb-1 capitalize">
                  {subject}
                </label>
                <input
                  name={subject}
                  value={marks[subject]}
                  onChange={handleChange}
                  placeholder={`Enter ${subject} marks`}
                  type="number"
                  className="border rounded-md p-2 w-full outline-indigo-500"
                />
              </div>
            ))}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-md font-semibold transition"
        >
          Save Marks
        </button>
      </form>
    </div>
  );
}

export default AddMark;
