
import React, { useState } from "react";
import "./StudentProfileCreate.css";

const initialForm = {
  fullName: "",
  rollNumber: "",
  classSection: "",
  institutionName: "",
  email: "",
  parentName: "",
  parentPhone: "",
  bloodGroup: "",
  dob: "",
  address: "",
};

export default function StudentProfileCreate({ onSave }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(form.parentPhone)) {
      alert("Please enter a valid 10-digit parent phone number.");
      return;
    }

    try {
      await onSave?.(form);
      alert("Student profile saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to save profile. Please try again.");
    }
  };

  const fields = [
    {
      title: "Personal Information",
      items: [
        ["fullName", "Full Name", "text"],
        ["dob", "Date of Birth", "date"],
        ["bloodGroup", "Blood Group", "select"],
      ],
    },
    {
      title: "Academic Information",
      items: [
        ["rollNumber", "Roll Number", "text"],
        ["classSection", "Class & Section", "text"],
        ["institutionName", "Institution Name", "text"],
      ],
    },
    {
      title: "Contact Information",
      items: [
        ["email", "Email Address", "email"],
        ["parentName", "Parent Name", "text"],
        ["parentPhone", "Parent Phone", "tel"],
      ],
    },
  ];

  return (
    <div className="profile-page">
      <aside className="profile-sidebar">
        <h2>🎓 Campus Portal</h2>

        <div className="sidebar-user">
          <span className="avatar">A</span>
          <div>
            <strong>Student Name</strong>
            <small>STUDENT</small>
          </div>
        </div>

        <p className="nav-heading">STUDENT PORTAL</p>

        {[
          "Student Home",
          "Timetable",
          "Attendance",
          "Homework & LMS",
          "Results & Report Card",
          "Digital Notebook",
          "Online Exam",
          "Fee Payments",
          "Teacher Chat",
          "My Profile",
        ].map((item) => (
          <div
            key={item}
            className={`nav-item ${
              item === "My Profile" ? "active" : ""
            }`}
          >
            {item}
          </div>
        ))}
      </aside>

      <main className="profile-main">
        <header className="profile-header">
          <strong>🎓 Student Portal</strong>
          <span>Session: 2026-27</span>
          <span className="header-user">A Student ▾</span>
        </header>

        <div className="profile-content">
          <div className="page-title">
            <div>
              <h2>👤 Create Student Profile</h2>
              <p>
                Complete your personal and academic information.
              </p>
            </div>
            <span className="profile-badge">NEW PROFILE</span>
          </div>

          <form onSubmit={handleSubmit}>
            {fields.map((section) => (
              <section className="form-card" key={section.title}>
                <h3>{section.title}</h3>

                <div className="form-grid">
                  {section.items.map(([name, label, type]) => (
                    <div className="form-group" key={name}>
                      <label htmlFor={name}>
                        {label} <span>*</span>
                      </label>

                      {type === "select" ? (
                        <select
                          id={name}
                          name={name}
                          value={form[name]}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select Blood Group</option>
                          {[
                            "A+", "A-", "B+", "B-",
                            "AB+", "AB-", "O+", "O-"
                          ].map((group) => (
                            <option key={group}>{group}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={name}
                          name={name}
                          type={type}
                          value={form[name]}
                          onChange={handleChange}
                          placeholder={`Enter ${label}`}
                          required
                          maxLength={
                            name === "parentPhone" ? 10 : undefined
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="form-card">
              <h3>Residential Information</h3>
              <div className="form-group">
                <label htmlFor="address">
                  Residential Address <span>*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter complete residential address"
                  rows="4"
                  required
                />
              </div>
            </section>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setForm(initialForm)}
              >
                Cancel
              </button>

              <button type="submit" className="save-btn">
                Save Student Profile
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
