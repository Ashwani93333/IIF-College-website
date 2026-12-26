import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Edit3, Plus, Trash2, Save, X, Upload, Image as ImageIcon } from 'lucide-react';

const EMPTY_FORM = {
  courseCode: '',
  title: '',
  dept: 'MANAGEMENT',
  collegeCode: '',
  durationYears: 3,
  totalSemesters: 6,
  annualFee: 0,
  perSemesterFee: 0,
  tourFee: 0,
  tourNote: '',
  examFee: 0,
  seatIntake: 0,
  eligibility: '',
  description: '',
  tagline: '',
  postcardImageUrl: '',
  highlightsText: '',
  careerScopeText: '',
  isAdmissionsOpen: true,
  displayOrder: 0
};

const parseHighlights = (text) =>
  String(text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

const parseCareerScope = (text) =>
  String(text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [title, ...items] = line.split('|').map(part => part.trim());
      return { title: title || 'Career Path', items: items.filter(Boolean) };
    });

const highlightsToText = (course) =>
  Array.isArray(course.highlights) && course.highlights.length ? course.highlights.join('\n') : '';

const careerScopeToText = (course) =>
  Array.isArray(course.careerScope) && course.careerScope.length
    ? course.careerScope.map(path => `${path.title || ''} | ${(path.items || []).join(' | ')}`).join('\n')
    : '';

const subjectsToText = (semester) =>
  (semester?.subjects || [])
    .map(subject => [subject.code, subject.name, subject.type || 'Theory', subject.credits ?? 4].join(' | '))
    .join('\n');

const parseSubjects = (text) =>
  String(text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [code, name, type, credits] = line.split('|').map(part => part.trim());
      return {
        code: code || '',
        name: name || code || '',
        type: type || 'Theory',
        credits: Number(credits) || 4
      };
    })
    .filter(subject => subject.name);

export default function AdminCoursesPage() {
  const {
    courses,
    createCourse,
    updateCourse,
    deleteCourse,
    toggleCourseAdmission,
    updateCourseSemesterSubjects,
    uploadFile
  } = useApp();

  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'curriculum'
  const [editingCourse, setEditingCourse] = useState(null); // null | 'new' | course object
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [selectedCurriculumCourse, setSelectedCurriculumCourse] = useState(courses[0]?.id || null);
  const [editingSemester, setEditingSemester] = useState(1);
  const [semesterSubjectsText, setSemesterSubjectsText] = useState('');
  const [semesterSaving, setSemesterSaving] = useState(false);

  const currentCurriculum =
    courses.find(c => c.id === selectedCurriculumCourse) || courses[0] || null;

  const selectedSemester = (currentCurriculum?.semesters || []).find(s => s.sem === editingSemester);

  const openCreate = () => {
    setEditingCourse('new');
    setForm(EMPTY_FORM);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setForm({
      courseCode: course.courseCode || course.code || '',
      title: course.title || '',
      dept: course.dept || (course.code === 'B.A.' ? 'HUMANITIES' : course.code === 'B.Com' ? 'COMMERCE' : 'MANAGEMENT'),
      collegeCode: course.collegeCode || '',
      durationYears: course.durationYears || 3,
      totalSemesters: course.totalSemesters || 6,
      annualFee: course.annualFee || 0,
      perSemesterFee: course.perSemesterFee || 0,
      tourFee: course.tourFee || 0,
      tourNote: course.tourNote || '',
      examFee: course.examFee || 0,
      seatIntake: course.seatIntake || 0,
      eligibility: course.eligibility || '',
      description: course.description || '',
      tagline: course.tagline || '',
      postcardImageUrl: course.postcardImageUrl || '',
      highlightsText: highlightsToText(course),
      careerScopeText: careerScopeToText(course),
      isAdmissionsOpen: course.isAdmissionsOpen !== false,
      displayOrder: course.displayOrder || 0
    });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadFile(file, 'courses');
      setForm(prev => ({ ...prev, postcardImageUrl: url }));
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      highlights: parseHighlights(form.highlightsText),
      careerScope: parseCareerScope(form.careerScopeText)
    };
    try {
      if (editingCourse === 'new') {
        await createCourse(payload);
        setActiveTab('courses');
      } else {
        await updateCourse(editingCourse.id, payload);
      }
      setEditingCourse(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (course) => {
    if (!window.confirm(`Delete "${course.title}"? This cannot be undone.`)) return;
    await deleteCourse(course.id);
  };

  const handleSelectCurriculum = (id) => {
    setSelectedCurriculumCourse(id);
    const course = courses.find(c => c.id === id);
    const firstSem = course?.semesters?.[0];
    setEditingSemester(firstSem?.sem || 1);
    setSemesterSubjectsText(subjectsToText(firstSem));
  };

  const handleLoadSemester = (sem) => {
    setEditingSemester(Number(sem));
    const semester = (currentCurriculum?.semesters || []).find(s => s.sem === Number(sem));
    setSemesterSubjectsText(subjectsToText(semester));
  };

  const handleSaveSemester = async () => {
    if (!currentCurriculum) return;
    setSemesterSaving(true);
    try {
      await updateCourseSemesterSubjects(
        currentCurriculum.id,
        Number(editingSemester),
        parseSubjects(semesterSubjectsText)
      );
    } finally {
      setSemesterSaving(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Undergraduate Degree Programs (NEP 2020) &amp; Fee Structure CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Add new programs, edit official CCSU college codes, annual tuition, semester splits, tour add-ons, seat intakes and the full public course page content.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={openCreate} className="btn-primary-gold" style={{ fontSize: '0.85rem', fontWeight: 800 }}>
            <Plus size={16} /> Add New Program
          </button>
          {/* View Switcher */}
          <div style={{ display: 'flex', gap: '0.5rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '6px' }}>
            <button
              onClick={() => setActiveTab('courses')}
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '4px',
                border: 'none',
                background: activeTab === 'courses' ? '#592106' : 'transparent',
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
                background: activeTab === 'curriculum' ? '#592106' : 'transparent',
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
      </div>

      {activeTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {courses.length === 0 && (
            <div className="data-card" style={{ padding: '2rem', gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>
              No programs found. Click <strong>Add New Program</strong> to create the first course.
            </div>
          )}
          {courses.map(course => (
            <div key={course.id} className="data-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', borderTop: '4px solid #472510' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <span className="code-tag" style={{ background: '#e0f2fe', color: '#0369a1', fontWeight: 800 }}>
                      {course.dept || 'PROGRAM'}
                    </span>
                    {course.collegeCode && (
                      <span className="code-tag" style={{ background: '#f8fafc', color: '#475569', fontWeight: 800 }}>
                        Code {course.collegeCode}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)', margin: '0.2rem 0' }}>{course.title}</h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {course.courseCode || course.code} · {course.degree}
                  </span>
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
                {course.tagline || course.shortDescription || course.description}
              </p>

              {/* Fee Breakdown Card */}
              <div style={{ background: '#f8fafc', padding: '1.15rem', borderRadius: '6px', marginBottom: '1.25rem', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Yearly Tuition Fee:</span>
                  <strong style={{ color: '#592106', fontSize: '1.15rem' }}>₹{Number(course.annualFee || 0).toLocaleString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Semester Split (2 Installments):</span>
                  <strong>₹{Number(course.perSemesterFee || 0).toLocaleString()} / sem</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Domestic Tour Add-on:</span>
                  <strong>{course.tourFee ? `₹${Number(course.tourFee).toLocaleString()}` : 'N/A'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Approved Seat Intake:</span>
                  <strong style={{ color: '#15803d' }}>{course.seatIntake} Seats</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <button
                  onClick={() => handleOpenEdit(course)}
                  className="btn-primary-gold"
                  style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem', padding: '0.65rem' }}
                >
                  <Edit3 size={15} /> Edit Details
                </button>
                <button
                  onClick={() => handleDelete(course)}
                  className="btn-outline-white"
                  style={{ color: '#b91c1c', borderColor: '#fecaca', fontSize: '0.85rem', padding: '0.65rem' }}
                  title="Delete program"
                >
                  <Trash2 size={15} />
                </button>
              </div>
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
                Edit the syllabus subjects for each semester. These are shown on the public course page.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <select
                className="form-control"
                style={{ width: 'auto', minWidth: '220px', fontWeight: 800 }}
                value={selectedCurriculumCourse || ''}
                onChange={e => handleSelectCurriculum(Number(e.target.value))}
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
              <select
                className="form-control"
                style={{ width: 'auto', minWidth: '140px', fontWeight: 800 }}
                value={editingSemester}
                onChange={e => handleLoadSemester(e.target.value)}
              >
                {Array.from({ length: currentCurriculum?.totalSemesters || 6 }, (_, i) => i + 1).map(sem => (
                  <option key={sem} value={sem}>Semester {sem}</option>
                ))}
              </select>
            </div>
          </div>

          {currentCurriculum ? (
            <>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                One subject per line in the format <strong>CODE | Subject Name | Theory/Practical | Credits</strong>.
              </p>
              <textarea
                className="form-control"
                rows="12"
                style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                value={semesterSubjectsText}
                onChange={e => setSemesterSubjectsText(e.target.value)}
                placeholder={`C010101T | Business Organisation | Theory | 6\nC010102T | Business Statistics | Theory | 6`}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.9rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {selectedSemester ? `${selectedSemester.subjects?.length || 0} subjects currently saved` : 'No subjects saved for this semester yet'}
                </span>
                <button onClick={handleSaveSemester} disabled={semesterSaving} className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  <Save size={15} /> {semesterSaving ? 'Saving…' : 'Save Semester Subjects'}
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
                {(currentCurriculum.semesters || []).map(semObj => (
                  <div key={semObj.sem} style={{ background: '#f8fafc', border: '1.5px solid #cbd5e1', borderRadius: '6px', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1rem', color: '#592106', fontWeight: 800 }}>Semester {semObj.sem}</h4>
                      <span style={{ fontSize: '0.75rem', background: '#e0f2fe', color: '#0369a1', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 700 }}>
                        {semObj.subjects?.length || 0} Subjects
                      </span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
                      {(semObj.subjects || []).map((sub, idx) => (
                        <li key={idx}>
                          <strong>{sub.code}:</strong> {sub.name} <span style={{ color: '#64748b', fontSize: '0.78rem' }}>({sub.type})</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>Create a program first to manage its curriculum.</p>
          )}
        </div>
      )}

      {/* Create / Edit Course Modal */}
      {editingCourse && (
        <div className="modal-overlay" onClick={() => setEditingCourse(null)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '820px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingCourse === 'new' ? 'Add New Program' : `Edit Program: ${editingCourse.title}`}
              </h3>
              <button onClick={() => setEditingCourse(null)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Program Code (unique) *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={form.courseCode}
                      onChange={e => setForm({ ...form, courseCode: e.target.value })}
                      placeholder="e.g. BBA-454 or MCOM-500"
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
                      <option value="SCIENCE">SCIENCE</option>
                      <option value="OTHER">OTHER</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Full Program Title *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Bachelor of Business Administration (B.B.A.)"
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>CCSU College Code</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.collegeCode}
                      onChange={e => setForm({ ...form, collegeCode: e.target.value })}
                      placeholder="e.g. 454"
                    />
                  </div>
                  <div className="form-group">
                    <label>Short Tagline</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.tagline}
                      onChange={e => setForm({ ...form, tagline: e.target.value })}
                      placeholder="e.g. Industry-centric management program"
                    />
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Duration (Years)</label>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={form.durationYears}
                      onChange={e => setForm({ ...form, durationYears: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Total Semesters</label>
                    <input
                      type="number"
                      min="1"
                      className="form-control"
                      value={form.totalSemesters}
                      onChange={e => setForm({ ...form, totalSemesters: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Display Order</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.displayOrder}
                      onChange={e => setForm({ ...form, displayOrder: Number(e.target.value) })}
                    />
                  </div>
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

                <div className="form-grid-3">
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
                    <label>Examination / Other Charges (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={form.examFee}
                      onChange={e => setForm({ ...form, examFee: Number(e.target.value) })}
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

                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <ImageIcon size={15} /> Landing Page Program Banner / Postcard Photograph
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={handlePhotoUpload}
                      disabled={uploadingPhoto}
                      style={{ flex: 1, minWidth: '220px' }}
                    />
                    {form.postcardImageUrl && (
                      <button
                        type="button"
                        onClick={() => setForm(prev => ({ ...prev, postcardImageUrl: '' }))}
                        className="btn-outline-white"
                        style={{ color: '#dc2626', borderColor: '#fecaca', background: '#fef2f2', fontSize: '0.8rem', padding: '0.45rem 0.75rem' }}
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.3rem' }}>
                    {uploadingPhoto
                      ? 'Uploading photograph to server…'
                      : 'Displayed on the public landing page under "Undergraduate Degree Programs (NEP 2020)".'}
                  </span>
                  {form.postcardImageUrl && (
                    <div style={{ marginTop: '0.65rem', borderRadius: '8px', overflow: 'hidden', border: '1px solid #cbd5e1', maxWidth: '340px', background: '#f8fafc' }}>
                      <img
                        src={form.postcardImageUrl}
                        alt="Program banner preview"
                        style={{ width: '100%', maxHeight: '180px', objectFit: 'contain', display: 'block' }}
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Key Features / Highlights (one per line)</label>
                  <textarea
                    rows="5"
                    className="form-control"
                    value={form.highlightsText}
                    onChange={e => setForm({ ...form, highlightsText: e.target.value })}
                    placeholder={"Internship in Industry / Summer Training\nThe syllabus is taught in Semester Mode"}
                  />
                </div>

                <div className="form-group">
                  <label>Career Opportunities (one per line: Title | Item 1 | Item 2)</label>
                  <textarea
                    rows="4"
                    className="form-control"
                    value={form.careerScopeText}
                    onChange={e => setForm({ ...form, careerScopeText: e.target.value })}
                    placeholder={"For Further Studies | MBA / PGDM | IAS / IES / IPS\nEmployment in Industry | Accountant | Entrepreneur"}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  <input
                    type="checkbox"
                    checked={form.isAdmissionsOpen}
                    onChange={e => setForm({ ...form, isAdmissionsOpen: e.target.checked })}
                  />
                  Admissions are open for this program
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setEditingCourse(null)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  <Save size={15} /> {saving ? 'Saving…' : editingCourse === 'new' ? 'Create Program' : 'Save Program Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
