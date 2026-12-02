import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ExternalLink, Plus, Trash2, Edit3, Globe } from 'lucide-react';

export default function AdminWeblinksPage() {
  const { weblinks, addWeblink, updateWeblink, deleteWeblink } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [form, setForm] = useState({
    title: '',
    url: '',
    badge: 'University Portal',
    description: '',
    active: true
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setForm({ title: '', url: '', badge: 'University Portal', description: '', active: true });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setForm({
      title: item.title || '',
      url: item.url || '',
      badge: item.badge || '',
      description: item.description || '',
      active: item.active !== false
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateWeblink(editingItem.id, form);
    } else {
      addWeblink(form);
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-navy)' }}>
            CCS University Weblinks CMS (Item 20)
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage official Chaudhary Charan Singh University portal links (Admission, Exam Form, Results, NEP 2020) displayed on the public portal.
          </p>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary-gold" style={{ fontSize: '0.85rem', padding: '0.55rem 1rem' }}>
          <Plus size={16} /> Add University Weblink
        </button>
      </div>

      <div className="data-card">
        <div className="data-table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Portal Title</th>
                <th>Category Badge</th>
                <th>Target URL</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {(weblinks || []).map((link) => (
                <tr key={link.id}>
                  <td><strong style={{ color: 'var(--primary-navy)' }}>{link.title}</strong></td>
                  <td>
                    <span className="code-tag" style={{ fontSize: '0.75rem' }}>{link.badge}</span>
                  </td>
                  <td>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ color: '#0d5c75', fontWeight: 700, fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Globe size={13} /> Open Link <ExternalLink size={12} />
                    </a>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: '300px' }}>
                    {link.description}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => handleOpenEdit(link)} style={{ color: '#0369a1', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete link "${link.title}"?`)) deleteWeblink(link.id);
                        }}
                        style={{ color: '#dc2626', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-navy)' }}>
                {editingItem ? `Edit Weblink: ${editingItem.title}` : 'Add CCSU Weblink'}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Portal Title *</label>
                  <input type="text" required className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. CCSU Exam Form Portal" />
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Target Portal URL *</label>
                    <input type="url" required className="form-control" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." />
                  </div>
                  <div className="form-group">
                    <label>Category Badge</label>
                    <input type="text" className="form-control" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} placeholder="e.g. Examinations" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea rows={3} className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline-white" style={{ color: 'var(--primary-navy)', borderColor: 'var(--border-subtle)' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary-gold">
                  {editingItem ? 'Save Changes' : 'Add Link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
