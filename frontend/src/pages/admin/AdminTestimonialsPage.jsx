import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { student1 } from '../../assets/assetImages';
import { 
  Plus, Trash2, Edit3, Star
} from 'lucide-react';

export default function AdminTestimonialsPage() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial, uploadFile } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Student",
    programme: "BBA",
    batch: "Batch 2023–26",
    role: "Management Scholar",
    quote: "",
    rating: 5,
    photoUrl: student1,
    videoUrl: "",
    isActive: true
  });

  const handleOpenAdd = () => {
    setEditingTestimonial(null);
    setForm({
      name: "",
      category: "Student",
      programme: "BBA",
      batch: "Batch 2023–26",
      role: "Management Scholar",
      quote: "",
      rating: 5,
      photoUrl: student1,
      videoUrl: "",
      isActive: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTestimonial(t);
    setForm({
      name: t.name || "",
      category: t.category || t.roleOrCategory || "Student",
      programme: t.programme || t.course || "BBA",
      batch: t.batch || "Batch 2023–26",
      role: t.role || t.designation || "Scholar",
      quote: t.quote || t.content || "",
      rating: t.rating || 5,
      photoUrl: t.photoUrl || t.photo || "",
      videoUrl: t.videoUrl || "",
      isActive: t.isActive !== false
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadFile(file, 'testimonials');
      setForm(prev => ({ ...prev, photoUrl: url }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTestimonial) {
      updateTestimonial(editingTestimonial.id, form);
    } else {
      addTestimonial(form);
    }
    setModalOpen(false);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Student Voices &amp; Alumni Testimonials CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage authentic student testimonials, quotes, corporate placement stories, and ratings displayed on the public landing page and admissions speak section.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add Student Testimonial
        </button>
      </div>

      {/* Testimonials Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {testimonials.length === 0 && (
          <div className="data-card" style={{ padding: '2rem', gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>
            No testimonials published yet. Click <strong>Add Student Testimonial</strong> to create the first one.
          </div>
        )}
        {testimonials.map(t => (
          <div key={t.id} className="data-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <img 
                    src={t.photoUrl || t.photo || student1} 
                    alt={t.name} 
                    style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ffcc4e' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', margin: '0 0 0.15rem' }}>
                      {t.name}
                    </h4>
                    <span style={{ fontSize: '0.78rem', background: '#f1f5f9', color: '#592106', padding: '0.15rem 0.45rem', borderRadius: '4px', fontWeight: 800 }}>
                      {t.category || t.roleOrCategory || 'Student'} • {t.programme || t.course || 'Program'}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    onClick={() => handleOpenEdit(t)}
                    style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                    title="Edit Testimonial"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete review from "${t.name}"?`)) {
                        deleteTestimonial(t.id);
                      }
                    }}
                    style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                    title="Delete Testimonial"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Star Rating */}
              <div style={{ display: 'flex', gap: '2px', color: '#ffcc4e', marginBottom: '0.65rem' }}>
                {[...Array(t.rating || 5)].map((_, i) => (
                  <Star key={i} size={15} fill="#ffcc4e" />
                ))}
              </div>

              {/* Quote */}
              <p style={{ fontSize: '0.88rem', color: 'var(--text-dark)', lineHeight: 1.55, fontStyle: 'italic', margin: '0 0 0.85rem' }}>
                "{t.quote || t.content}"
              </p>

              {t.role && (
                <div style={{ fontSize: '0.8rem', color: '#15803d', fontWeight: 700 }}>
                  Role: {t.role}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', marginTop: '0.75rem' }}>
              <span style={{ color: t.isActive !== false ? '#15803d' : '#94a3b8', fontWeight: 700 }}>
                {t.isActive !== false ? '• Published on Public Portal' : '• Draft / Hidden'}
              </span>
              <button 
                onClick={() => handleOpenEdit(t)}
                className="btn-outline-white" 
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem', color: '#592106', borderColor: '#cbd5e1' }}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Testimonial Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={e => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingTestimonial ? `Edit Testimonial: ${editingTestimonial.name}` : "Add Student Testimonial"}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Student / Alumnus Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      className="form-control"
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                    >
                      <option value="Student">Student</option>
                      <option value="Alumni">Alumni</option>
                      <option value="Dignitary">Dignitary</option>
                      <option value="Employer">Employer</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Program *</label>
                    <select
                      className="form-control"
                      value={form.programme}
                      onChange={e => setForm({ ...form, programme: e.target.value })}
                    >
                      <option value="BBA">Bachelor of Business Administration (BBA)</option>
                      <option value="B.Com">Bachelor of Commerce (B.Com)</option>
                      <option value="B.A.">Bachelor of Arts (B.A.)</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-group">
                    <label>Batch / Academic Year</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.batch}
                      onChange={e => setForm({ ...form, batch: e.target.value })}
                      placeholder="e.g. Batch 2023–26"
                    />
                  </div>
                  <div className="form-group">
                    <label>Current Role / Placement</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.role}
                      onChange={e => setForm({ ...form, role: e.target.value })}
                      placeholder="e.g. Financial Analyst or College Topper"
                    />
                  </div>
                  <div className="form-group">
                    <label>Star Rating (1-5)</label>
                    <select
                      className="form-control"
                      value={form.rating}
                      onChange={e => setForm({ ...form, rating: Number(e.target.value) })}
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Very Good)</option>
                      <option value="3">3 Stars (Good)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Student Review / Testimonial Quote *</label>
                  <textarea 
                    rows={4}
                    required
                    className="form-control"
                    value={form.quote}
                    onChange={e => setForm({ ...form, quote: e.target.value })}
                    placeholder="Enter student's quote about faculty mentorship, campus life, infrastructure, or placements..."
                  />
                </div>

                {/* Photo Upload & Preview */}
                <div className="form-group">
                  <label>Upload Student Photo</label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img 
                      src={form.photoUrl || student1} 
                      alt="Preview" 
                      style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #cbd5e1' }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileUpload} 
                        className="form-control"
                        style={{ fontSize: '0.82rem' }}
                      />
                      <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
                        Select a local JPG, PNG, or WebP image file.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>YouTube / Video Link (Optional)</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={form.videoUrl}
                    onChange={e => setForm({ ...form, videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="checkbox" 
                    id="tActive"
                    checked={form.isActive}
                    onChange={e => setForm({ ...form, isActive: e.target.checked })}
                    style={{ width: '18px', height: '18px' }}
                  />
                  <label htmlFor="tActive" style={{ margin: 0, fontWeight: 700, cursor: 'pointer' }}>
                    Publish live on Student Speak &amp; Landing Page
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)', fontSize: '0.85rem' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" style={{ fontSize: '0.85rem' }}>
                  {editingTestimonial ? "Save Changes" : "Publish Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
