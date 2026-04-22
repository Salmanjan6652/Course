import React, { useState } from "react";
import cs from "../../../assets/photo.avif";
import "./Detail.css";
import { Plus } from "lucide-react";
import Assessment from "../Assessment";
import Student from "../Student"; // ✅ ADDED

const Detail = () => {

  const [activeTab, setActiveTab] = useState("plan");
  const [showForm, setShowForm] = useState(false);
  const [weeks, setWeeks] = useState([]);

  const [weekTitle, setWeekTitle] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [weekTags, setWeekTags] = useState([]);
  const [subjectInput, setSubjectInput] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  const [editId, setEditId] = useState(null);
  const [pdfPopup, setPdfPopup] = useState(null);

  const course = {
    title: "Data Structures & Algorithms",
    code: "CS-403",
    image: cs,
  };

  // ADD TAG
  const addTag = () => {
    if (!tagInput.trim()) return;
    setWeekTags([...weekTags, tagInput]);
    setTagInput("");
  };

  // SUBMIT / UPDATE
  const handleWeekSubmit = () => {
    if (!weekTitle.trim()) return;

    const data = {
      id: editId || Date.now(),
      subject: subjectInput,
      title: weekTitle,
      tags: weekTags,
      pdf: pdfFile ? URL.createObjectURL(pdfFile) : null
    };

    if (editId) {
      setWeeks(weeks.map(w => w.id === editId ? data : w));
    } else {
      setWeeks([...weeks, data]);
    }

    setWeekTitle("");
    setWeekTags([]);
    setSubjectInput("");
    setPdfFile(null);
    setEditId(null);
    setShowForm(false);
  };

  // EDIT
  const handleEdit = (w) => {
    setWeekTitle(w.title);
    setSubjectInput(w.subject);
    setWeekTags(w.tags);
    setPdfFile(null);
    setEditId(w.id);
    setShowForm(true);
  };

  return (
    <div className="page">
      <div className="main-container">

        {/* HEADER */}
        <div className="course-header-card">
          <img src={course.image} className="course-img" alt="course" />
          <div className="info">
            <h1>{course.title}</h1>
            <p>{course.code}</p>
          </div>
        </div>

        {/* TABS */}
        <div className="tabs">
          {["plan", "assessment", "students"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? "tab active" : "tab"}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="content">

          {/* ================= PLAN TAB ================= */}
          {activeTab === "plan" && (
            <>
              <button
                className="big-add-btn"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} /> Add Week Plan
              </button>

              {/* FORM */}
              {showForm && (
                <div style={{
                  marginTop: "15px",
                  padding: "15px",
                  background: "#eef2ff",
                  borderRadius: "12px"
                }}>
                  <h3>{editId ? "Update Weekly Plan" : "Create Weekly Plan"}</h3>

                  <input
                    value={subjectInput}
                    onChange={(e) => setSubjectInput(e.target.value)}
                    placeholder="Subject Name"
                    style={{ width: "100%", padding: "10px", marginTop: "10px" }}
                  />

                  <input
                    value={weekTitle}
                    onChange={(e) => setWeekTitle(e.target.value)}
                    placeholder="Week Title"
                    style={{ width: "100%", padding: "10px", marginTop: "10px" }}
                  />

                  <input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="Add Topic"
                    style={{ width: "100%", padding: "10px", marginTop: "10px" }}
                  />

                  <button
                    onClick={addTag}
                    style={{
                      marginTop: "10px",
                      background: "#2563eb",
                      color: "white",
                      padding: "8px 12px",
                      borderRadius: "8px"
                    }}
                  >
                    Add Topic
                  </button>

                  {/* PDF UPLOAD */}
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setPdfFile(e.target.files[0])}
                    style={{ marginTop: "10px" }}
                  />

                  <div style={{ marginTop: "10px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {weekTags.map((t, i) => (
                      <span key={i} style={{
                        background: "#3b82f6",
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "12px"
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                    <button
                      onClick={handleWeekSubmit}
                      style={{
                        background: editId ? "orange" : "green",
                        color: "white",
                        padding: "8px 12px",
                        borderRadius: "8px"
                      }}
                    >
                      {editId ? "Update" : "Submit"}
                    </button>

                    <button onClick={() => setShowForm(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* WEEK CARDS */}
              <div style={{ marginTop: "20px" }}>
                {weeks.map((w) => (
                  <div
                    key={w.id}
                    style={{
                      width: "100%",
                      background: "#DBE4EF",
                      border: "1px solid #e5e7eb",
                      padding: "18px",
                      borderRadius: "14px",
                      marginBottom: "15px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start"
                    }}
                  >

                    <div style={{ width: "100%", textAlign: "left" }}>
                      <div style={{
                        display: "inline-block",
                        background: "#EFF6FF",
                        color: "#2563EB",
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: "700",
                        marginBottom: "8px"
                      }}>
                        {w.title}
                      </div>

                      <h3 style={{
                        marginBottom: "6px",
                        fontWeight: "600",
                        color: "#1F2937"
                      }}>
                        {w.subject}
                      </h3>

                      <div style={{
                        display: "flex",
                        gap: "6px",
                        flexWrap: "wrap"
                      }}>
                        {w.tags.map((t, i) => (
                          <span key={i} style={{
                            background: "#e0e7ff",
                            color: "#1e3a8a",
                            padding: "4px 10px",
                            borderRadius: "10px",
                            fontSize: "12px"
                          }}>
                            {t}
                          </span>
                        ))}
                      </div>

                      {w.pdf && (
                        <div
                          onClick={() => setPdfPopup(w.id)}
                          style={{
                            marginTop: "12px",
                            background: "#F9FAFB",
                            padding: "10px",
                            borderRadius: "10px",
                            cursor: "pointer",
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "12px",
                            fontWeight: "600",
                            color: "#4B5563"
                          }}
                        >
                          <span>📄 PDF Uploaded</span>
                          <span>View / Download →</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleEdit(w)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        cursor: "pointer"
                      }}
                    >
                      Edit
                    </button>

                  </div>
                ))}
              </div>
            </>
          )}

          {/* ================= ASSESSMENT TAB ================= */}
          {activeTab === "assessment" && <Assessment />}

          {/* ================= STUDENTS TAB ================= */}
          {activeTab === "students" && <Student />}  {/* ✅ FIXED */}

          {/* PDF POPUP */}
          {pdfPopup && (
            <div style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.6)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}>
              <div style={{
                width: "80%",
                height: "80%",
                background: "white",
                borderRadius: "12px",
                padding: "10px"
              }}>
                <button onClick={() => setPdfPopup(null)}>Close</button>

                <iframe
                  src={weeks.find(w => w.id === pdfPopup)?.pdf}
                  width="100%"
                  height="95%"
                  title="PDF"
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Detail;