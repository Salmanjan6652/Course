import React, { useState } from "react";
import "./Student.css";

const Student = () => {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    semester: "",
    regNo: "",
    department: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    setFormData({
      name: "",
      semester: "",
      regNo: "",
      department: "",
      email: ""
    });

    setShowForm(false);
  };

  return (
    <div className="student-container">

      {/* ONLY BUTTON INITIALLY */}
      {!showForm && (
        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          Add New Student
        </button>
      )}

      {/* FORM ONLY AFTER CLICK */}
      {showForm && (
        <div className="student-card">

          {/* TITLE INSIDE FORM */}
          <h2 className="student-title">Enroll New Student</h2>

          <form onSubmit={handleSubmit} className="student-form">

            <div className="form-group">
              <label>Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
              />
            </div>

            <div className="form-group">
              <label>Semester</label>
              <input
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                placeholder="Spring 2024"
              />
            </div>

            <div className="form-group">
              <label>Registration No</label>
              <input
                name="regNo"
                value={formData.regNo}
                onChange={handleChange}
                placeholder="CS-123"
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="CS"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="abc@gmail.com"
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="btn-submit">
                Add
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
};

export default Student;