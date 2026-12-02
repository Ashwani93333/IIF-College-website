import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MonitorPlay, BookOpen, Cpu, Plus, Trash2, Edit3 } from 'lucide-react';

export default function AdminFacilitiesPage() {
  const { facilityItems, addFacilityItem, updateFacilityItem, deleteFacilityItem } = useApp();

  const [activeTab, setActiveTab] = useState('CLASSROOM'); // 'CLASSROOM' | 'LIBRARY' | 'COMPUTER_CENTRE'
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    sectionType: 'CLASSROOM',
    title: '',
    badge: 'LEARNING SPACES',
    description: '',
    statValue: '',
    statLabel: '',
    photoUrl: '',
    active: true
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({
      sectionType: activeTab,
      title: '',
      badge: activeTab === 'CLASSROOM' ? 'LEARNING SPACES' : activeTab === 'LIBRARY' ? 'KNOWLEDGE RESOURCE CENTER' : 'HIGH PERFORMANCE COMPUTING',
      description: '',
      statValue: '',
      statLabel: '',
      photoUrl: '',
      active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      sectionType: item.sectionType || activeTab,
      title: item.title || '',
      badge: item.badge || '',
      description: item.description || '',
      statValue: item.statValue || '',
      statLabel: item.statLabel || '',
      photoUrl: item.photoUrl || '',
      active: item.active !== false
    });
    setModalOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setForm((prev) => ({ ...prev, photoUrl: ev.target.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateFacilityItem(editingItem.id, form);
    } else {
      addFacilityItem(form);
    }
    setModalOpen(false);
  };

  const filtered = (facilityItems || []).filter((f) => f.sectionType === activeTab);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            Infrastructure &amp; Academic Facilities CMS
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage 100% Air-Conditioned Smart Classrooms (Item 11), Central Library &amp; Archives (Item 12), and Computer Centre (Item 13).
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add Facility Item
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
            borderBottom: activeTab === 'CLASSROOM' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'CLASSROOM' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          11. Smart Classrooms ({(facilityItems || []).filter(f => f.sectionType === 'CLASSROOM').length})
        </button>

        <button
          onClick={() => setActiveTab('LIBRARY')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'LIBRARY' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'LIBRARY' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          12. Central Library &amp; Archives ({(facilityItems || []).filter(f => f.sectionType === 'LIBRARY').length})
        </button>

        <button
          onClick={() => setActiveTab('COMPUTER_CENTRE')}
          style={{
            padding: '0.75rem 1.25rem',
            fontWeight: 800,
            fontSize: '0.9rem',
            border: 'none',
            borderBottom: activeTab === 'COMPUTER_CENTRE' ? '3px solid #dfb235' : '3px solid transparent',
            color: activeTab === 'COMPUTER_CENTRE' ? '#062a36' : '#64748b',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          13. Computer Centre ({(facilityItems || []).filter(f => f.sectionType === 'COMPUTER_CENTRE').length})
        </button>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {filtered.map((item) => (
          <div key={item.id} className="data-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {item.photoUrl && (
                <div style={{ height: '170px', overflow: 'hidden', background: '#062a36' }}>
                  <img src={item.photoUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span className="code-tag" style={{ fontSize: '0.72rem' }}>{item.badge || activeTab}</span>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button onClick={() => handleOpenEdit(item)} style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete "${item.title}"?`)) deleteFacilityItem(item.id);
                      }}
                      style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                {item.statValue && (
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0d5c75', marginBottom: '0.2rem' }}>
                    {item.statValue} <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 700 }}>{item.statLabel}</span>
                  </div>
                )}
                <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-navy)', margin: '0 0 0.4rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{item.description}</p>
              </div>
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
                {editingItem ? `Edit Facility: ${editingItem.title}` : 'Add Facility Item'}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Facility Section *</label>
                    <select className="form-control" value={form.sectionType} onChange={(e) => setForm({ ...form, sectionType: e.target.value })}>
                      <option value="CLASSROOM">11. Smart Classrooms</option>
                      <option value="LIBRARY">12. Central Library &amp; Archives</option>
                      <option value="COMPUTER_CENTRE">13. Computer Centre</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Section Badge</label>
                    <input type="text" className="form-control" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Title / Feature Heading *</label>
                  <input type="text" required className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>

                {form.sectionType === 'LIBRARY' && (
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Highlight Stat Number (Optional)</label>
                      <input type="text" className="form-control" placeholder="e.g. 55,000+" value={form.statValue} onChange={(e) => setForm({ ...form, statValue: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Stat Label (Optional)</label>
                      <input type="text" className="form-control" placeholder="e.g. Books in Finance & Accounting" value={form.statLabel} onChange={(e) => setForm({ ...form, statLabel: e.target.value })} />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Upload Facility Photograph</label>
                  <input type="file" accept="image/*" className="form-control" onChange={handleFileUpload} />
                  {form.photoUrl && (
                    <div style={{ marginTop: '0.75rem', borderRadius: '8px', overflow: 'hidden', height: '140px', border: '1px solid #cbd5e1' }}>
                      <img src={form.photoUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <textarea rows={3} required className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold">
                  {editingItem ? 'Save Changes' : 'Add Facility'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
