import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Trash2, Edit3, Upload } from 'lucide-react';

export default function AdminFacilitiesPage() {
  const { facilityItems, addFacilityItem, updateFacilityItem, deleteFacilityItem, uploadFile } = useApp();

  const [activeTab, setActiveTab] = useState('CLASSROOM'); // 'CLASSROOM' | 'LIBRARY' | 'COMPUTER_CENTRE'
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    sectionType: 'CLASSROOM',
    photoUrl: '',
    active: true
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({
      sectionType: activeTab,
      photoUrl: '',
      active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      sectionType: item.sectionType || activeTab,
      photoUrl: item.photoUrl || '',
      active: item.active !== false
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      try {
        const url = await uploadFile(file, 'facilities');
        setForm((prev) => ({ ...prev, photoUrl: url }));
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.photoUrl) {
      alert('Please upload a photograph.');
      return;
    }
    const payload = {
      sectionType: form.sectionType,
      title: `${form.sectionType} Photo`,
      badge: form.sectionType,
      description: '',
      statValue: '',
      statLabel: '',
      photoUrl: form.photoUrl,
      active: form.active !== false
    };
    if (editingItem) {
      updateFacilityItem(editingItem.id, payload);
    } else {
      addFacilityItem(payload);
    }
    setModalOpen(false);
  };

  const filtered = (facilityItems || []).filter((f) => f.sectionType === activeTab && f.photoUrl);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Infrastructure &amp; Academic Facilities Photos CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Upload photos only for Smart Classrooms, Central Library &amp; Archives, and Computer Centre.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Upload Photo
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid #e2e8f0', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('CLASSROOM')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'CLASSROOM' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'CLASSROOM' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          11. Smart Classrooms ({(facilityItems || []).filter(f => f.sectionType === 'CLASSROOM' && f.photoUrl).length})
        </button>

        <button
          onClick={() => setActiveTab('LIBRARY')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'LIBRARY' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'LIBRARY' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          12. Central Library &amp; Archives ({(facilityItems || []).filter(f => f.sectionType === 'LIBRARY' && f.photoUrl).length})
        </button>

        <button
          onClick={() => setActiveTab('COMPUTER_CENTRE')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'COMPUTER_CENTRE' ? '3px solid #ffcc4e' : '3px solid transparent',
            color: activeTab === 'COMPUTER_CENTRE' ? '#592106' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          13. Computer Centre ({(facilityItems || []).filter(f => f.sectionType === 'COMPUTER_CENTRE' && f.photoUrl).length})
        </button>
      </div>

      {/* Photo-only Matrix Grid */}
      {filtered.length === 0 ? (
        <div className="data-card" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
          <Upload size={32} style={{ opacity: 0.45, marginBottom: '0.5rem' }} />
          <p style={{ margin: 0 }}>No photos uploaded in this section yet. Click &ldquo;Upload Photo&rdquo; to add one.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
          {filtered.map((item) => (
            <div key={item.id} className="data-card" style={{ overflow: 'hidden', position: 'relative', aspectRatio: '4 / 3' }}>
              <img src={item.photoUrl} alt="Facility" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: '8px', right: '8px', display: 'flex', gap: '0.35rem' }}>
                <button
                  onClick={() => handleOpenEdit(item)}
                  style={{ background: '#ffffff', color: '#592106', border: 'none', borderRadius: '4px', padding: '0.35rem', cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}
                  title="Replace Photo"
                >
                  <Edit3 size={14} />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Delete this photo?')) deleteFacilityItem(item.id);
                  }}
                  style={{ background: '#ef4444', color: '#ffffff', border: 'none', borderRadius: '4px', padding: '0.35rem', cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}
                  title="Delete Photo"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingItem ? 'Replace Facility Photo' : 'Upload Facility Photo'}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Facility Section *</label>
                  <select className="form-control" value={form.sectionType} onChange={(e) => setForm({ ...form, sectionType: e.target.value })}>
                    <option value="CLASSROOM">11. Smart Classrooms</option>
                    <option value="LIBRARY">12. Central Library &amp; Archives</option>
                    <option value="COMPUTER_CENTRE">13. Computer Centre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Upload Photograph *</label>
                  <input type="file" accept="image/*" className="form-control" onChange={handleFileUpload} />
                  {uploading && <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.35rem' }}>Uploading photo...</div>}
                  {form.photoUrl && (
                    <div style={{ marginTop: '0.75rem', borderRadius: '8px', overflow: 'hidden', height: '200px', border: '1px solid #cbd5e1' }}>
                      <img src={form.photoUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold" disabled={uploading}>
                  {editingItem ? 'Save Photo' : 'Publish Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
