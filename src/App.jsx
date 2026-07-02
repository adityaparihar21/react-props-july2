import { useState } from "react";

const FONTS_LINK =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap";

const STYLES = `
.sms-root {
  --ink: #1B2E28;
  --ink-soft: #24382F;
  --forest: #35594A;
  --forest-light: #4C7862;
  --paper: #FAF6EC;
  --paper-dim: #F1EBDA;
  --line: #DCD2B4;
  --ochre: #C0842C;
  --rust: #AD4A32;
  --muted: #6B7A70;
  --text: #22302A;
  font-family: 'IBM Plex Sans', sans-serif;
  background: var(--paper-dim);
  min-height: 100vh;
  color: var(--text);
}

.sms-root * { box-sizing: border-box; }

.sms-display { font-family: 'Fraunces', serif; }
.sms-mono { font-family: 'IBM Plex Mono', monospace; }

/* NAVBAR */
.sms-navbar {
  background: var(--ink);
  color: var(--paper);
  padding: 22px 32px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 3px solid var(--ochre);
}
.sms-navbar-title {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 0.3px;
}
.sms-navbar-title span { color: var(--ochre); }
.sms-navbar-sub {
  font-size: 12.5px;
  color: #A9BDB1;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-top: 4px;
}
.sms-navbar-count {
  text-align: right;
}
.sms-navbar-count-num {
  font-size: 30px;
  font-weight: 600;
}
.sms-navbar-count-label {
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #A9BDB1;
}

/* LAYOUT */
.sms-body {
  max-width: 1080px;
  margin: 0 auto;
  padding: 36px 24px 10px;
}

/* SEARCH BAR */
.sms-search-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--paper);
  border: 1.5px solid var(--line);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 28px;
}
.sms-search-wrap svg { flex-shrink: 0; color: var(--forest); }
.sms-search-input {
  border: none;
  outline: none;
  background: transparent;
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 15px;
  width: 100%;
  color: var(--text);
}
.sms-search-input::placeholder { color: #9AA79E; }

/* FORM CARD */
.sms-form-card {
  background: var(--ink);
  border-radius: 10px;
  padding: 24px 26px 22px;
  margin-bottom: 36px;
  position: relative;
  overflow: hidden;
}
.sms-form-card::before {
  content: "ENROLL";
  position: absolute;
  right: -10px;
  top: -14px;
  font-family: 'Fraunces', serif;
  font-size: 64px;
  font-weight: 700;
  color: rgba(255,255,255,0.035);
  letter-spacing: 2px;
  pointer-events: none;
}
.sms-form-title {
  color: var(--paper);
  font-size: 13px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 16px;
  color: #A9BDB1;
}
.sms-form-grid {
  display: grid;
  grid-template-columns: 2fr 1.4fr 0.8fr auto;
  gap: 12px;
  align-items: end;
}
@media (max-width: 720px) {
  .sms-form-grid { grid-template-columns: 1fr; }
}
.sms-field label {
  display: block;
  font-size: 11px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: #86988D;
  margin-bottom: 6px;
}
.sms-field input {
  width: 100%;
  background: #223A31;
  border: 1.5px solid #3C5A4C;
  border-radius: 6px;
  padding: 11px 12px;
  color: var(--paper);
  font-size: 14.5px;
  font-family: 'IBM Plex Sans', sans-serif;
  outline: none;
  transition: border-color 0.15s ease;
}
.sms-field input::placeholder { color: #6E8377; }
.sms-field input:focus { border-color: var(--ochre); }

.sms-add-btn {
  background: var(--ochre);
  color: var(--ink);
  border: none;
  border-radius: 6px;
  padding: 11px 20px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.12s ease, background 0.15s ease;
}
.sms-add-btn:hover { background: #D4933A; transform: translateY(-1px); }
.sms-add-btn:active { transform: translateY(0); }

.sms-form-error {
  margin-top: 12px;
  color: #E8A98F;
  font-size: 12.5px;
  letter-spacing: 0.2px;
}

/* LIST HEADER */
.sms-list-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 16px;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 8px;
}
.sms-list-header h2 {
  font-size: 15px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--forest);
  font-weight: 600;
}
.sms-list-header span {
  font-size: 12px;
  color: var(--muted);
}

/* GRID OF CARDS */
.sms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  padding-bottom: 40px;
}

/* CATALOG CARD */
.sms-card {
  background: var(--paper);
  border: 1.5px solid var(--line);
  border-radius: 4px;
  padding: 18px 18px 16px;
  position: relative;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  box-shadow: 0 1px 0 var(--line);
}
.sms-card:hover {
  transform: rotate(-0.6deg) translateY(-3px);
  box-shadow: 4px 8px 18px rgba(27, 46, 39, 0.18);
}
.sms-card::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 14px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--paper-dim);
  border: 1.5px solid var(--line);
  box-shadow: 18px 0 0 0 var(--paper-dim), 18px 0 0 1.5px var(--line);
}
.sms-card-roll {
  font-size: 10.5px;
  letter-spacing: 1px;
  color: var(--ochre);
  margin-bottom: 10px;
  margin-left: 40px;
}
.sms-card-name {
  font-size: 19px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 10px;
  line-height: 1.25;
}
.sms-card-row {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  padding: 7px 0;
  border-top: 1px dashed var(--line);
  color: var(--text);
}
.sms-card-row:first-of-type { border-top: 1px dashed var(--line); margin-top: 2px; }
.sms-card-row-label {
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--muted);
  font-size: 10.5px;
}
.sms-card-row-value { font-weight: 500; }

.sms-delete-btn {
  margin-top: 14px;
  width: 100%;
  background: transparent;
  border: 1.5px solid var(--rust);
  color: var(--rust);
  border-radius: 5px;
  padding: 8px 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.6px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.sms-delete-btn:hover {
  background: var(--rust);
  color: var(--paper);
}

/* EMPTY STATE */
.sms-empty {
  text-align: center;
  padding: 50px 20px;
  color: var(--muted);
  background: var(--paper);
  border: 1.5px dashed var(--line);
  border-radius: 8px;
}
.sms-empty-title {
  font-family: 'Fraunces', serif;
  font-size: 20px;
  color: var(--ink);
  margin-bottom: 6px;
}
.sms-empty-sub { font-size: 13px; }

/* FOOTER */
.sms-footer {
  background: var(--ink);
  color: #86988D;
  text-align: center;
  padding: 18px 20px;
  font-size: 12px;
  letter-spacing: 0.5px;
  margin-top: 20px;
}
.sms-footer span { color: var(--ochre); }
`;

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
      <link rel="stylesheet" href={FONTS_LINK} />
      <style>{STYLES}</style>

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
