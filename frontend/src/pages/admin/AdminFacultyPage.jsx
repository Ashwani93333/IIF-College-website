import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Plus, Trash2, Edit3, Mail, GraduationCap, Phone, 
  Upload, Search, Filter, CheckCircle2, User, BookOpen 
} from 'lucide-react';

export default function AdminFacultyPage() {
  const { faculty, addFaculty, updateFaculty, deleteFaculty } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("All");

  const [form, setForm] = useState({
    name: "",
    designation: "Assistant Professor",
    department: "Department of Management Studies",
    qualifications: "MBA, UGC-NET",
    experience: "5+ Years",
    email: "",
    phone: "",
    specialization: "Corporate Governance & Financial Accounting",
    bio: "",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    isActive: true
  });

  const handleOpenAdd = () => {
    setEditingFaculty(null);
    setForm({
      name: "",
      designation: "Assistant Professor",
      department: "Department of Management Studies",
      qualifications: "MBA, UGC-NET",
      experience: "5+ Years",
      email: "",
      phone: "",
      specialization: "Corporate Governance & Financial Accounting",
      bio: "",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      isActive: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (f) => {
    setEditingFaculty(f);
    setForm({
      name: f.name || "",
      designation: f.designation || "Assistant Professor",
      department: f.department || "Department of Management Studies",
      qualifications: f.qualifications || "",
      experience: f.experience || "",
      email: f.email || "",
      phone: f.phone || "",
      specialization: f.specialization || "",
      bio: f.bio || "",
      photoUrl: f.photoUrl || f.photo || "",
      isActive: f.isActive !== false
    });
    setModalOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setForm(prev => ({ ...prev, photoUrl: uploadEvent.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingFaculty) {
      updateFaculty(editingFaculty.id, form);
    } else {
      addFaculty(form);
    }
    setModalOpen(false);
  };

  // Filtered List
  const filteredFaculty = faculty.filter(f => {
    const s = search.toLowerCase();
    const matchesSearch = 
      (f.name || "").toLowerCase().includes(s) ||
      (f.designation || "").toLowerCase().includes(s) ||
      (f.qualifications || "").toLowerCase().includes(s) ||
      (f.email || "").toLowerCase().includes(s);

    const matchesDept = filterDept === "All" || f.department === filterDept;

    return matchesSearch && matchesDept;
  });

  return (
    <div>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Faculty Mentorship &amp; Academic Leadership CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage faculty profiles, academic credentials, research specializations, and leadership appointments shown on the public directory.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add Faculty Profile
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="data-card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Search Faculty
            </label>
            <div style={{ position: 'relative', marginTop: '0.35rem' }}>
              <input 
                type="text" 
                placeholder="Name, Designation, Qualification..." 
                className="form-control"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '2.2rem' }}
              />
              <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Filter by Department
            </label>
            <select 
              className="form-control" 
              style={{ marginTop: '0.35rem' }}
              value={filterDept}
              onChange={e => setFilterDept(e.target.value)}
            >
              <option value="All">All Departments</option>
              <option value="Institutional Leadership">Institutional Leadership</option>
              <option value="Department of Management Studies">Department of Management Studies</option>
              <option value="Department of Commerce">Department of Commerce</option>
              <option value="Department of Humanities & Liberal Arts">Department of Humanities &amp; Liberal Arts</option>
            </select>
          </div>
        </div>
      </div>

      {/* Faculty Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredFaculty.map(f => (
          <div key={f.id} className="data-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <img 
                  src={f.photoUrl || f.photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"} 
                  alt={f.name} 
                  style={{ width: '85px', height: '95px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0, border: '1.5px solid #cbd5e1' }}
                />
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--primary-navy)', margin: '0 0 0.2rem' }}>{f.name}</h4>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button 
                        onClick={() => handleOpenEdit(f)}
                        style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Edit Faculty"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`Remove ${f.name} from directory?`)) {
                            deleteFaculty(f.id);
                          }
                        }}
                        style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                        title="Remove Faculty"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: '#b45309', fontWeight: '800' }}>
                    {f.designation}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#062a36', fontWeight: 700, margin: '0.15rem 0' }}>
                    {f.department}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {f.qualifications} {f.experience ? `• ${f.experience}` : ''}
                  </div>
                </div>
              </div>

              {f.specialization && (
                <div style={{ fontSize: '0.82rem', background: '#f8fafc', padding: '0.5rem 0.75rem', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '0.75rem' }}>
                  <strong>Specialization:</strong> {f.specialization}
                </div>
              )}

              {f.bio && (
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 1rem' }}>
                  {f.bio}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', fontSize: '0.8rem' }}>
              <span style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Mail size={13} /> {f.email || "counseling@iif.edu"}
              </span>
              <button 
                onClick={() => handleOpenEdit(f)}
                className="btn-outline-white" 
                style={{ padding: '0.3rem 0.65rem', fontSize: '0.76rem', color: '#062a36', borderColor: '#cbd5e1' }}
              >
                Edit Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Faculty Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '720px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingFaculty ? `Edit Faculty: ${editingFaculty.name}` : "Add New Faculty Profile"}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Faculty Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Prof. (Dr.) Manju Agarwal"
                    />
                  </div>
                  <div className="form-group">
                    <label>Designation *</label>
                    <select
                      className="form-control"
                      value={form.designation}
                      onChange={e => setForm({ ...form, designation: e.target.value })}
                    >
                      <option value="Dean & Professor">Dean &amp; Professor</option>
                      <option value="Professor">Professor</option>
                      <option value="Associate Professor">Associate Professor</option>
                      <option value="Assistant Professor">Assistant Professor</option>
                      <option value="Chief Mentor & Founder Chairman">Chief Mentor &amp; Founder Chairman</option>
                      <option value="Adjunct / Visiting Professor">Adjunct / Visiting Professor</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Academic Department *</label>
                    <select
                      className="form-control"
                      value={form.department}
                      onChange={e => setForm({ ...form, department: e.target.value })}
                    >
                      <option value="Institutional Leadership">Institutional Leadership</option>
                      <option value="Department of Management Studies">Department of Management Studies</option>
                      <option value="Department of Commerce">Department of Commerce</option>
                      <option value="Department of Humanities & Liberal Arts">Department of Humanities &amp; Liberal Arts</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Academic Qualifications *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control"
                      value={form.qualifications}
                      onChange={e => setForm({ ...form, qualifications: e.target.value })}
                      placeholder="e.g. Ph.D., MBA (SRCC), UGC-NET"
                    />
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Total Experience</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.experience}
                      onChange={e => setForm({ ...form, experience: e.target.value })}
                      placeholder="e.g. 15+ Years"
                    />
                  </div>
                  <div className="form-group">
                    <label>Official Email</label>
                    <input 
                      type="email" 
                      className="form-control"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="faculty@iif.edu"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone / Extension</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91-9999321586"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Research Specialization / Core Subjects</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={form.specialization}
                    onChange={e => setForm({ ...form, specialization: e.target.value })}
                    placeholder="e.g. Monetary Economics, International Banking, Financial Modeling"
                  />
                </div>

                {/* Photo Upload & Preview */}
                <div className="form-group">
                  <label>Faculty Profile Photo</label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img 
                      src={form.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"} 
                      alt="Preview" 
                      style={{ width: '70px', height: '70px', borderRadius: '6px', objectFit: 'cover', border: '1.5px solid #cbd5e1' }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="form-control"
                        style={{ marginBottom: '0.4rem', fontSize: '0.82rem' }}
                      />
                      <input 
                        type="text" 
                        placeholder="Or enter Image URL directly..." 
                        className="form-control"
                        value={form.photoUrl}
                        onChange={e => setForm({ ...form, photoUrl: e.target.value })}
                        style={{ fontSize: '0.82rem' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Pedagogy, Ivy Background &amp; Bio</label>
                  <textarea 
                    rows={3} 
                    className="form-control"
                    value={form.bio}
                    onChange={e => setForm({ ...form, bio: e.target.value })}
                    placeholder="Brief background on teaching pedigree (SRCC, IIT Delhi, Columbia, etc.), authored books, and awards..."
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  {editingFaculty ? "Save Faculty Profile" : "Add Faculty"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
