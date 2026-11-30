import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, Edit3, CheckCircle2, XCircle, GraduationCap, Plane, Award, Plus, Layers } from 'lucide-react';

export default function AdminCoursesPage() {
  const { courses, updateCourse, toggleCourseAdmission, updateCourseSemesterSubjects } = useApp();
  const [editingCourse, setEditingCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'curriculum'
  const [selectedCurriculumCourse, setSelectedCurriculumCourse] = useState(courses[0]?.id || 1);

  const [form, setForm] = useState({
    title: "",
    code: "",
    dept: "MANAGEMENT",
    collegeCode: "",
    degree: "Undergraduate (3 Years / 6 Semesters)",
    annualFee: 0,
    perSemesterFee: 0,
    tourFee: 0,
    tourNote: "",
    examFee: 0,
    seatIntake: 0,
    eligibility: "",
    description: "",
    tagline: ""
  });

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setForm({
      title: course.title || "",
      code: course.code || "",
      dept: course.dept || (course.code === 'B.A.' ? 'HUMANITIES' : course.code === 'B.Com' ? 'COMMERCE' : 'MANAGEMENT'),
      collegeCode: course.collegeCode || "",
      degree: course.degree || "Undergraduate (3 Years / 6 Semesters)",
      annualFee: course.annualFee || 0,
      perSemesterFee: course.perSemesterFee || 0,
      tourFee: course.tourFee || (course.code === 'BBA' ? 50000 : course.code === 'B.Com' ? 30000 : 0),
      tourNote: course.tourNote || (course.code === 'BBA' ? 'BBA++ (With Domestic Tour): Additional ₹ 50,000/-' : course.code === 'B.Com' ? 'BCom++ (With Domestic Tour): Additional ₹ 30,000/-' : 'Charged by CCSU directly'),
      examFee: course.examFee || 0,
      seatIntake: course.seatIntake || 0,
      eligibility: course.eligibility || "",
      description: course.description || "",
      tagline: course.tagline || ""
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateCourse(editingCourse.id, form);
    setEditingCourse(null);
  };

  const currentCurriculum = courses.find(c => c.id === Number(selectedCurriculumCourse)) || courses[0];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Undergraduate Degree Programs (NEP 2020) &amp; Fee Structure CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Configure degree programs (BBA, B.Com, B.A.), official CCSU college codes, annual tuition, semester splits, tour add-ons, and seat intakes.
          </p>
        </div>

        {/* View Switcher */}
        <div style={{ display: 'flex', gap: '0.5rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '6px' }}>
          <button
            onClick={() => setActiveTab('courses')}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '4px',
              border: 'none',
              background: activeTab === 'courses' ? '#062a36' : 'transparent',
              color: activeTab === 'courses' ? '#ffffff' : '#475569',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer'
            }}
          >
            Degree Fee Structures
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '4px',
              border: 'none',
              background: activeTab === 'curriculum' ? '#062a36' : 'transparent',
              color: activeTab === 'curriculum' ? '#ffffff' : '#475569',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer'
            }}
          >
            Curriculum &amp; Semesters
          </button>
        </div>
      </div>

      {activeTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {courses.map(course => (
            <div key={course.id} className="data-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', borderTop: `4px solid ${course.code === 'BBA' ? '#062a36' : course.code === 'B.Com' ? '#0d5c75' : '#7e22ce'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <span className="code-tag" style={{ background: course.code === 'B.A.' ? '#f3e8ff' : course.code === 'B.Com' ? '#fef3c7' : '#e0f2fe', color: course.code === 'B.A.' ? '#7e22ce' : course.code === 'B.Com' ? '#92400e' : '#0369a1', fontWeight: 800 }}>
                      {course.dept || (course.code === 'B.A.' ? 'HUMANITIES' : course.code === 'B.Com' ? 'COMMERCE' : 'MANAGEMENT')}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', margin: '0.2rem 0' }}>{course.title}</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>{course.degree}</span>
                </div>

                <button
                  onClick={() => toggleCourseAdmission(course.id)}
                  style={{
                    background: course.isAdmissionsOpen ? '#dcfce7' : '#fee2e2',
                    color: course.isAdmissionsOpen ? '#166534' : '#b91c1c',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {course.isAdmissionsOpen ? "Admissions Open" : "Seats Closed"}
                </button>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', flexGrow: 1, lineHeight: 1.5 }}>
                {course.description}
              </p>

              {/* Fee Breakdown Card */}
              <div style={{ background: '#f8fafc', padding: '1.15rem', borderRadius: '6px', marginBottom: '1.25rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Yearly Tuition Fee:</span>
                  <strong style={{ color: '#062a36', fontSize: '1.15rem' }}>₹{course.annualFee?.toLocaleString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Semester Split (2 Installments):</span>
                  <strong>₹{course.perSemesterFee?.toLocaleString()} / sem</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Domestic Tour Add-on:</span>
                  <strong>{course.tourFee ? `₹${course.tourFee.toLocaleString()}` : 'N/A'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Approved Seat Intake:</span>
                  <strong style={{ color: '#15803d' }}>{course.seatIntake} Seats</strong>
                </div>
              </div>

              <button
                onClick={() => handleOpenEdit(course)}
                className="btn-primary-gold"
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem', padding: '0.65rem' }}
              >
                <Edit3 size={15} /> Edit Fees, Codes &amp; Norms
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Curriculum & Semester Subjects View */}
      {activeTab === 'curriculum' && (
        <div className="data-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-navy)', margin: 0 }}>
                NEP 2020 Semester Course Subjects
              </h3>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                View and manage syllabus subjects for each semester mode.
              </p>
            </div>
            <select
              className="form-control"
              style={{ width: 'auto', minWidth: '240px', fontWeight: 800 }}
              value={selectedCurriculumCourse}
              onChange={e => setSelectedCurriculumCourse(Number(e.target.value))}
            >
              {courses.map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {(currentCurriculum?.semesters || []).map((semObj) => (
              <div key={semObj.sem} style={{ background: '#f8fafc', border: '1.5px solid #cbd5e1', borderRadius: '6px', padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1rem', color: '#062a36', fontWeight: 800 }}>Semester {semObj.sem}</h4>
                  <span style={{ fontSize: '0.75rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 700 }}>
                    {semObj.subjects?.length || 0} Subjects
                  </span>
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
                  {semObj.subjects?.map((sub, idx) => (
                    <li key={idx}>
                      <strong>{sub.code}:</strong> {sub.name} <span style={{ color: '#64748b', fontSize: '0.78rem' }}>({sub.type})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {editingCourse && (
        <div className="modal-overlay" onClick={() => setEditingCourse(null)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '780px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                Edit Program: {editingCourse.title}
              </h3>
              <button onClick={() => setEditingCourse(null)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Program Code</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control"
                      value={form.code}
                      onChange={e => setForm({ ...form, code: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Department</label>
                    <select
                      className="form-control"
                      value={form.dept}
                      onChange={e => setForm({ ...form, dept: e.target.value })}
                    >
                      <option value="MANAGEMENT">MANAGEMENT</option>
                      <option value="COMMERCE">COMMERCE</option>
                      <option value="HUMANITIES">HUMANITIES</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Full Program Title</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                  />
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Annual Tuition Fee (₹) *</label>
                    <input 
                      type="number" 
                      required 
                      className="form-control"
                      value={form.annualFee}
                      onChange={e => {
                        const val = Number(e.target.value);
                        setForm({ ...form, annualFee: val, perSemesterFee: Math.round(val / 2) });
                      }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Semester Split Fee (₹)</label>
                    <input 
                      type="number" 
                      required 
                      className="form-control"
                      value={form.perSemesterFee}
                      onChange={e => setForm({ ...form, perSemesterFee: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Tour Additional Fee (₹)</label>
                    <input 
                      type="number" 
                      className="form-control"
                      value={form.tourFee}
                      onChange={e => setForm({ ...form, tourFee: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Approved Seat Capacity *</label>
                    <input 
                      type="number" 
                      required 
                      className="form-control"
                      value={form.seatIntake}
                      onChange={e => setForm({ ...form, seatIntake: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Tour / Examination Note</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.tourNote}
                      onChange={e => setForm({ ...form, tourNote: e.target.value })}
                      placeholder="e.g. 1st & 3rd Year Tour fee or University fee note"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Minimum Eligibility Requirements</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={form.eligibility}
                    onChange={e => setForm({ ...form, eligibility: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Detailed Program Description (NEP 2020)</label>
                  <textarea 
                    rows="3" 
                    className="form-control"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setEditingCourse(null)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  Save Program &amp; Fee Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
