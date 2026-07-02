import { useState } from "react";

import './App.css';

function Navbar({ totalStudents }) {
  return (
    <div className="sms-navbar">
      <div>
        <div className="sms-navbar-title sms-display">
          The Roll<span>book</span>
        </div>
        <div className="sms-navbar-sub">Student Management Ledger</div>
      </div>
      <div className="sms-navbar-count">
        <div className="sms-navbar-count-num sms-mono">{totalStudents}</div>
        <div className="sms-navbar-count-label">
          {totalStudents === 1 ? "Student Enrolled" : "Students Enrolled"}
        </div>
      </div>
    </div>
  );
}

function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !course.trim() || !age) {
      setError("Fill in name, course, and age to enroll a student.");
      return;
    }
    if (Number(age) <= 0 || Number(age) > 120) {
      setError("Enter a realistic age.");
      return;
    }
    onAdd({ name: name.trim(), course: course.trim(), age: Number(age) });
    setName("");
    setCourse("");
    setAge("");
    setError("");
  };

  return (
    <form className="sms-form-card" onSubmit={handleSubmit}>
      <div className="sms-form-title">New Entry</div>
      <div className="sms-form-grid">
        <div className="sms-field">
          <label htmlFor="sms-name">Student Name</label>
          <input
            id="sms-name"
            type="text"
            placeholder="e.g. Priya Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="sms-field">
          <label htmlFor="sms-course">Course</label>
          <input
            id="sms-course"
            type="text"
            placeholder="e.g. Computer Science"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>
        <div className="sms-field">
          <label htmlFor="sms-age">Age</label>
          <input
            id="sms-age"
            type="number"
            placeholder="20"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <button type="submit" className="sms-add-btn">
          + Add Student
        </button>
      </div>
      {error && <div className="sms-form-error">{error}</div>}
    </form>
  );
}

function StudentCard({ student, index, onDelete }) {
  const roll = "C-" + String(index + 1).padStart(3, "0");
  return (
    <div className="sms-card">
      <div className="sms-card-roll sms-mono">{roll}</div>
      <div className="sms-card-name sms-display">{student.name}</div>
      <div className="sms-card-row">
        <span className="sms-card-row-label">Course</span>
        <span className="sms-card-row-value">{student.course}</span>
      </div>
      <div className="sms-card-row">
        <span className="sms-card-row-label">Age</span>
        <span className="sms-card-row-value">{student.age}</span>
      </div>
      <button className="sms-delete-btn" onClick={() => onDelete(student.id)}>
        Remove From Ledger
      </button>
    </div>
  );
}

function StudentList({ students, allStudents, onDelete, searchTerm }) {
  if (allStudents.length === 0) {
    return (
      <div className="sms-empty">
        <div className="sms-empty-title sms-display">The ledger is empty</div>
        <div className="sms-empty-sub">Enroll your first student using the form above.</div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="sms-empty">
        <div className="sms-empty-title sms-display">No matches for "{searchTerm}"</div>
        <div className="sms-empty-sub">Try a different name.</div>
      </div>
    );
  }

  return (
    <div className="sms-grid">
      {students.map((student, index) => (
        <StudentCard
          key={student.id}
          student={student}
          index={allStudents.findIndex((s) => s.id === student.id)}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <div className="sms-footer">
      Rollbook Dashboard · <span>{new Date().getFullYear()}</span> · Built for keeping tidy records
    </div>
  );
}

export default function StudentDashboard() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aarav Mehta", course: "Computer Science", age: 20 },
    { id: 2, name: "Sara Iqbal", course: "Mechanical Engineering", age: 21 },
    { id: 3, name: "Devika Rao", course: "Economics", age: 19 },
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = (student) => {
    setStudents((prev) => [...prev, { id: Date.now(), ...student }]);
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sms-root">
      <Navbar totalStudents={students.length} />

      <div className="sms-body">
        <div className="sms-search-wrap">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="sms-search-input"
            type="text"
            placeholder="Search students by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <StudentForm onAdd={handleAdd} />

        <div className="sms-list-header">
          <h2 className="sms-display">Current Roster</h2>
          <span>
            Showing {filteredStudents.length} of {students.length}
          </span>
        </div>

        <StudentList
          students={filteredStudents}
          allStudents={students}
          onDelete={handleDelete}
          searchTerm={searchTerm}
        />
      </div>

      <Footer />
    </div>
  );
}
