import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Tv, Sparkles, Plus, Trash2, Edit3 } from 'lucide-react';

export default function AdminCampusUpdatesPage() {
  const { campusUpdates, addCampusUpdate, updateCampusUpdate, deleteCampusUpdate, uploadFile } = useApp();

  const [activeTab, setActiveTab] = useState('CONFERENCE'); // 'CONFERENCE' | 'STUDENT_ACTIVITY' | 'MEDIA_COVERAGE'
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    updateType: 'CONFERENCE',
    title: '',
    category: 'ACADEMIC SUMMITS',
    subtitle: '',
    description: '',
    eventDate: new Date().toISOString().split('T')[0],
    photoUrl: '',
    active: true
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({
      updateType: activeTab,
      title: '',
      category: activeTab === 'CONFERENCE' ? 'ACADEMIC SUMMITS' : activeTab === 'STUDENT_ACTIVITY' ? 'CULTURAL CELEBRATION' : 'PRESS & BROADCAST',
      subtitle: '',
      description: '',
      eventDate: new Date().toISOString().split('T')[0],
      photoUrl: '',
      active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      updateType: item.updateType || activeTab,
      title: item.title || '',
      category: item.category || '',
      subtitle: item.subtitle || '',
      description: item.description || '',
      eventDate: item.eventDate || new Date().toISOString().split('T')[0],
      photoUrl: item.photoUrl || '',
      active: item.active !== false
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = await uploadFile(file, 'updates');
      setForm((prev) => ({ ...prev, photoUrl: url }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateCampusUpdate(editingItem.id, form);
    } else {
      addCampusUpdate(form);
    }
    setModalOpen(false);
  };

  const filtered = (campusUpdates || []).filter((u) => u.updateType === activeTab);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Conferences, Student Activities &amp; Media Presence CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage International Conference Proceedings (Item 16), Student Activities &amp; Campus Events (Item 17), and Media Presence &amp; Public Coverage (Item 18).
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add Entry
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('CONFERENCE')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'CONFERENCE' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'CONFERENCE' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          16. International Conferences ({(campusUpdates || []).filter(u => u.updateType === 'CONFERENCE').length})
        </button>

        <button
          onClick={() => setActiveTab('STUDENT_ACTIVITY')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'STUDENT_ACTIVITY' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'STUDENT_ACTIVITY' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          17. Student Activities &amp; Events ({(campusUpdates || []).filter(u => u.updateType === 'STUDENT_ACTIVITY').length})
        </button>

        <button
          onClick={() => setActiveTab('MEDIA_COVERAGE')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'MEDIA_COVERAGE' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'MEDIA_COVERAGE' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          18. Media Presence &amp; Coverage ({(campusUpdates || []).filter(u => u.updateType === 'MEDIA_COVERAGE').length})
        </button>
      </div>

      {/* Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filtered.map((item) => (
          <div key={item.id} className="data-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {item.photoUrl && (
                <div style={{ width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', background: '#f1f2f2' }}>
                  <img src={item.photoUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }} />
                </div>
              )}
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span className="code-tag" style={{ fontSize: '0.72rem' }}>{item.category || activeTab}</span>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button onClick={() => handleOpenEdit(item)} style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete "${item.title}"?`)) deleteCampusUpdate(item.id);
                      }}
                      style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', margin: '0 0 0.3rem' }}>{item.title}</h4>
                {item.subtitle && (
                  <div style={{ fontSize: '0.8rem', color: '#472510', fontWeight: 700, marginBottom: '0.45rem' }}>{item.subtitle}</div>
                )}
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{item.description}</p>
              </div>
            </div>
            <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', color: '#64748b' }}>
              Date: <strong>{item.eventDate}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingItem ? `Edit: ${editingItem.title}` : 'Add Campus Update'}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Section Type *</label>
                    <select className="form-control" value={form.updateType} onChange={(e) => setForm({ ...form, updateType: e.target.value })}>
                      <option value="CONFERENCE">16. International Conference Proceedings</option>
                      <option value="STUDENT_ACTIVITY">17. Student Activities &amp; Campus Events</option>
                      <option value="MEDIA_COVERAGE">18. Media Presence &amp; Public Coverage</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Category Badge</label>
                    <input type="text" className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Title / Headline *</label>
                  <input type="text" required className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Subtitle / Caption</label>
                    <input type="text" className="form-control" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Event / Coverage Date</label>
                    <input type="date" className="form-control" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Upload Photograph / Press Clipping</label>
                  <input type="file" accept="image/*" className="form-control" onChange={handleFileUpload} />
                  {form.photoUrl && (
                    <div style={{ marginTop: '0.75rem', borderRadius: '8px', overflow: 'hidden', width: '100%', maxWidth: '380px', aspectRatio: '16 / 9', border: '1px solid #cbd5e1', background: '#f1f2f2' }}>
                      <img src={form.photoUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }} />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Detailed Description / Proceedings *</label>
                  <textarea rows={3} required className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold">
                  {editingItem ? 'Save Changes' : 'Publish Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
