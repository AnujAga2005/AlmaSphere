import React, { useState } from "react";

// Sample data
const studentData = [
  { id: 1, name: "Aarav Sharma", roll: "21CS101", semester: 5, stream: "Computer Science", contact: "9876543210" },
  { id: 2, name: "Diya Patel", roll: "22ME205", semester: 3, stream: "Mechanical", contact: "8765432109" },
  { id: 3, name: "Rohan Joshi", roll: "20EE303", semester: 7, stream: "Electrical", contact: "7654321098" },
  { id: 4, name: "Priya Verma", roll: "21CS115", semester: 5, stream: "Computer Science", contact: "6543210987" },
];

const alumniData = [
  { id: 1, name: "Priya Sharma", batch: 2018, company: "Google", contact: "5432109876" },
  { id: 2, name: "Amit Kumar", batch: 2016, company: "Deloitte", contact: "4321098765" },
];

const teacherData = [
  { id: 1, name: "Dr. Anil Kumar", department: "Computer Science", subject: "Data Structures", contact: "3210987654" },
  { id: 2, name: "Prof. Sunita Singh", department: "Mechanical", subject: "Thermodynamics", contact: "2109876543" },
];

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState("students");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDropdownToggle = (id) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const filteredStudents = studentData.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredAlumni = alumniData.filter((a) =>
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredTeachers = teacherData.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderTable = () => {
    switch (activeTab) {
      case "students":
        return (
          <table className="table table-striped table-hover">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Roll No.</th>
                <th>Semester</th>
                <th>Stream</th>
                <th>Contact</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.semester}</td>
                  <td>{student.stream}</td>
                  <td>{student.contact}</td>
                  <td>
                    <div className="dropdown">
                      <button
                        className="btn btn-light btn-sm"
                        onClick={() => handleDropdownToggle(student.id)}
                      >
                        <i className="bi bi-list"></i>
                      </button>
                      {openDropdown === student.id && (
                        <ul className="dropdown-menu show">
                          <li>
                            <a className="dropdown-item" href="#">
                              Suspend
                            </a>
                          </li>
                          <li>
                            <a className="dropdown-item text-danger" href="#">
                              Delete
                            </a>
                          </li>
                        </ul>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "alumni":
        return (
          <table className="table table-striped table-hover">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Batch</th>
                <th>Company</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlumni.map((alumnus) => (
                <tr key={alumnus.id}>
                  <td>{alumnus.name}</td>
                  <td>{alumnus.batch}</td>
                  <td>{alumnus.company}</td>
                  <td>{alumnus.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "teachers":
        return (
          <table className="table table-striped table-hover">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Subject</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.name}</td>
                  <td>{teacher.department}</td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      default:
        return null;
    }
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* --- SIDEBAR --- */}
      <aside class="sidebar d-none d-md-block">
      <div class="p-4">
        <h4 class="fw-bold text-primary">AlmaSphere</h4>
      </div>
      <nav class="px-3">
        <a href="/dashboard" class="mb-2">
          <i class="bi bi-house-door me-2"></i> Home
        </a>
        <a href="/directory" class="mb-2">
          <i class="bi bi-search me-2"></i> Directory
        </a>
        <a href="/events" class="mb-2">
          <i class="bi bi-calendar-event me-2"></i> Events
        </a>
        <a href="/mentorship" class="mb-2">
          <i class="bi bi-people me-2"></i> Mentorship
        </a>
        <a href="/donations" class="mb-2">
          <i class="bi bi-cash me-2"></i> Donations
        </a>
        <a href="/admin-portal" class="active">
          <i class="bi bi-person-workspace me-2"></i> Admin Portal
        </a>
      </nav>
    </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* --- HEADER --- */}
        <header className="d-flex justify-content-between align-items-center p-4 bg-white border-bottom">
          <h2 className="fw-bold text-dark">Admin Portal</h2>
          <img
            src="https://placehold.co/40x40/E2E8F0/4A5568?text=A"
            alt="Admin"
            className="rounded-circle"
          />
        </header>

        {/* --- MAIN --- */}
        <main className="flex-grow-1 overflow-auto">
          {/* --- ACTION BUTTONS --- */}
          <div className="p-4 bg-white border-bottom d-flex gap-3">
            <button className="btn btn-primary">Create Event</button>
            <button className="btn btn-success">Create Fundraiser</button>
          </div>

          {/* --- TABS --- */}
          <div className="p-4 bg-white border-bottom">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "students" ? "active" : ""}`}
                  onClick={() => setActiveTab("students")}
                >
                  Student's Directory
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "alumni" ? "active" : ""}`}
                  onClick={() => setActiveTab("alumni")}
                >
                  Alumni Directory
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "teachers" ? "active" : ""}`}
                  onClick={() => setActiveTab("teachers")}
                >
                  Teacher's Directory
                </button>
              </li>
            </ul>
          </div>

          {/* --- TABLE --- */}
          <div className="p-4">
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="card shadow-sm">
              <div className="card-body">{renderTable()}</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
